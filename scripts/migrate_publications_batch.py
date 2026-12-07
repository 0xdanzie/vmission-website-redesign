"""
Migrate Publications Batch 1 — 82 Verified New Publication Issues (2021-2026)
Source: C:/Users/Danish Syed/Downloads/vmission-migration-workbench (Read-Only)
Destination: C:/Users/Danish Syed/Downloads/vmission-git-workspace/src/data/publications.ts
"""
import json
import os
import sys

WORKBENCH_DIR = r"C:\Users\Danish Syed\Downloads\vmission-migration-workbench"
GIT_WORKSPACE_DIR = r"C:\Users\Danish Syed\Downloads\vmission-git-workspace"

CROSSWALK_PATH = os.path.join(WORKBENCH_DIR, "inventory", "stage-3b-data-crosswalk-v7.json")
CANDIDATES_PATH = os.path.join(WORKBENCH_DIR, "exports", "publication-candidates.json")
LIBRARY_PUBS_PATH = os.path.join(WORKBENCH_DIR, "exports", "library-v1", "publications.json")

DEST_PUBS_TS_PATH = os.path.join(GIT_WORKSPACE_DIR, "src", "data", "publications.ts")
GW_COVERS_DIR = os.path.join(GIT_WORKSPACE_DIR, "public", "images", "vmission", "publications", "covers")

ARCHIVE_404_IDS = {"vs_2026_04", "vs_2024_10", "vs_2023_02"}

def run_migration():
    print("Loading workbench datasets...")
    with open(CROSSWALK_PATH, "r", encoding="utf-8") as f:
        crosswalk = json.load(f)

    with open(CANDIDATES_PATH, "r", encoding="utf-8") as f:
        candidates = {c["id"]: c for c in json.load(f)}

    with open(LIBRARY_PUBS_PATH, "r", encoding="utf-8") as f:
        lib_pubs = {p["id"]: p for p in json.load(f)}

    new_pubs_meta = [
        r for r in crosswalk["raw_extraction_records"]
        if r.get("source_type") == "publication" and r.get("classification") == "NEW_RECORD"
    ]
    print(f"Identified {len(new_pubs_meta)} NEW_RECORD publication items in crosswalk v7.")

    gw_files = set(os.listdir(GW_COVERS_DIR))

    new_records = []
    for r in new_pubs_meta:
        sid = r["source_id"]
        cand = candidates[sid]
        lp = lib_pubs[sid]
        wb_cov = lp.get("cover_image_path", "")
        wb_filename = os.path.basename(wb_cov) if wb_cov else ""

        prefix = "vs" if cand["publication_series"] == "Vedanta Sandesh" else "vp"
        m_abbr = cand["month"][:3].lower() if cand.get("month") else "unk"
        year = cand["year"]
        month = cand["month"]

        norm_jpg = f"{prefix}-{year}-{m_abbr}-cover.jpg"
        norm_png = f"{prefix}-{year}-{m_abbr}-cover.png"

        if norm_jpg in gw_files:
            chosen_cover = norm_jpg
        elif norm_png in gw_files:
            chosen_cover = norm_png
        elif wb_filename in gw_files:
            chosen_cover = wb_filename
        else:
            raise FileNotFoundError(f"Cover missing for {sid}: tried {norm_jpg}, {norm_png}, {wb_filename}")

        # Choose download URL: for known 404s on archive.org or missing pdf_url, fall back to mirrors
        mirrors = cand.get("download_mirrors") or {}
        if sid in ARCHIVE_404_IDS:
            dl_url = mirrors.get("google_drive") or mirrors.get("box") or cand.get("pdf_url") or ""
        else:
            dl_url = cand.get("pdf_url") or mirrors.get("google_drive") or mirrors.get("box") or mirrors.get("pcloud") or mirrors.get("archive_org_download") or ""

        archive_url = mirrors.get("archive_org_details") or mirrors.get("archive_org_download") or cand.get("pdf_url") or dl_url
        read_online = mirrors.get("pubhtml5") or mirrors.get("google_drive")

        # Mark latest issues: November 2026 for Sandesh, September 2026 for Piyush
        is_latest = (sid in ("vs_2026_11", "vp_2026_09"))

        if cand["publication_series"] == "Vedanta Sandesh":
            desc = f"Vedanta Sandesh {month} {year} monthly issue sharing discourses by Swami Atmananda Saraswati, scriptural commentaries, and Ashram updates."
            lang = "English"
        else:
            desc = f"Vedanta Piyush {month} {year} monthly Hindi issue sharing discourses by Swami Atmananda Saraswati, scriptural commentaries, and Ashram updates."
            lang = "Hindi"

        rec = {
            "id": f"{prefix}-{year}-{m_abbr}",
            "canonicalId": f"canonical-{sid}",
            "type": cand["publication_series"],
            "title": cand["title"],
            "month": month,
            "year": year,
            "coverImage": f"/images/vmission/publications/covers/{chosen_cover}",
            "language": lang,
            "downloadUrl": dl_url,
            "archiveUrl": archive_url,
            "mirrors": mirrors,
            "description": desc,
            "isLatest": is_latest,
            "localCover": f"/images/vmission/publications/covers/{chosen_cover}",
            "sourceCoverUrl": cand.get("cover_url"),
            "canonicalSource": cand.get("source_page_url"),
            "is_published": True,
        }
        if read_online:
            rec["readOnlineUrl"] = read_online

        new_records.append(rec)

    print(f"Constructed {len(new_records)} publication records.")

    # Read current publications.ts
    with open(DEST_PUBS_TS_PATH, "r", encoding="utf-8") as f:
        existing_ts = f.read()

    start_token = "export const PUBLICATIONS: Publication[] = ["
    start_idx = existing_ts.find(start_token) + len("export const PUBLICATIONS: Publication[] = ")
    end_token = "\n];\n\nexport const publications"
    end_idx = existing_ts.find(end_token, start_idx) + 2

    raw_json = existing_ts[start_idx:end_idx]
    all_current_pubs = json.loads(raw_json)

    # Filter out any newly added items if already run previously, so we only append to the original 250
    original_250_pubs = [p for p in all_current_pubs if not (p.get("canonicalId", "").startswith("canonical-vs_") or p.get("canonicalId", "").startswith("canonical-vp_"))]
    print(f"Base canonical publications: {len(original_250_pubs)}")

    # Sort new records chronologically descending: year desc, then month desc
    month_order = {
        "January": 1, "February": 2, "March": 3, "April": 4,
        "May": 5, "June": 6, "July": 7, "August": 8,
        "September": 9, "October": 10, "November": 11, "December": 12
    }
    new_records.sort(key=lambda x: (x["year"], month_order.get(x.get("month", ""), 0)), reverse=True)

    combined_pubs = new_records + original_250_pubs
    print(f"Combined total publications: {len(combined_pubs)}")

    # Format the array nicely
    formatted_json = json.dumps(combined_pubs, indent=2, ensure_ascii=False)

    # Reconstruct publications.ts
    prefix_code = existing_ts[:start_idx]
    suffix_code = existing_ts[end_idx:]

    # Update availableYears in suffix_code
    years_token_start = "export const availableYears: number[] = ["
    years_token_end = "];"
    y_start = suffix_code.find(years_token_start)
    y_end = suffix_code.find(years_token_end, y_start) + len(years_token_end)

    all_years = sorted(list(set(p["year"] for p in combined_pubs if p.get("year"))), reverse=True)
    new_years_block = "export const availableYears: number[] = [\n" + ",\n".join(f"  {y}" for y in all_years) + "\n];"

    suffix_code = suffix_code[:y_start] + new_years_block + suffix_code[y_end:]

    # Update header comment
    sandesh_total = sum(1 for p in combined_pubs if p["type"] == "Vedanta Sandesh")
    piyush_total = sum(1 for p in combined_pubs if p["type"] == "Vedanta Piyush")
    ebooks_total = sum(1 for p in combined_pubs if p["type"] == "E-Books")
    study_total = sum(1 for p in combined_pubs if p["type"] == "Study & Chant Texts")
    
    # Replace header comment if present
    import re
    prefix_code = re.sub(r"// Total Canonical Entities: [^\n]+", f"// Total Canonical Entities: {len(combined_pubs)} (Sandesh: {sandesh_total}, Piyush: {piyush_total}, Books: {ebooks_total}, Study Texts: {study_total})", prefix_code)

    new_ts_content = prefix_code + formatted_json + suffix_code

    with open(DEST_PUBS_TS_PATH, "w", encoding="utf-8") as f:
        f.write(new_ts_content)

    print(f"Successfully updated {DEST_PUBS_TS_PATH}!")
    print(f"Summary: {sandesh_total} Sandesh, {piyush_total} Piyush, {ebooks_total} E-Books, {study_total} Study Texts. Total: {len(combined_pubs)}")
    print(f"Available years: {all_years}")

if __name__ == "__main__":
    run_migration()
