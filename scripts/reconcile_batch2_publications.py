"""
Batch 2 Reconcile Script — E-Books & Study Texts
Applies confirmed metadata enrichments, connects existing cover assets, cleans uncleaned titles,
and migrates the 7 verified missing publications from WordPress Page 7575 into publications.ts.
Workspace: vmission-git-workspace
"""
import json
import os
import re

GW_DIR = r"C:\Users\Danish Syed\Downloads\vmission-git-workspace"
DEST_TS_PATH = os.path.join(GW_DIR, "src", "data", "publications.ts")
PUBLIC_DIR = os.path.join(GW_DIR, "public")

def run_batch2():
    with open(DEST_TS_PATH, "r", encoding="utf-8") as f:
        existing_ts = f.read()

    start_token = "export const PUBLICATIONS: Publication[] = ["
    start_idx = existing_ts.find(start_token) + len("export const PUBLICATIONS: Publication[] = ")
    end_token = "\n];\n\nexport const publications"
    end_idx = existing_ts.find(end_token, start_idx) + 2

    raw_json = existing_ts[start_idx:end_idx]
    pubs = json.loads(raw_json)
    print(f"Loaded {len(pubs)} publications from {DEST_TS_PATH}.")

    # 1. Enrich existing Study Texts with verified local cover paths
    cover_enrichments = {
        # Vishnu Sahasranama (all 20 parts 411 to 430)
        **{f"study-text-000{i}": "/images/vmission/publications/study-text-vishnu-sahasranama.jpg" for i in range(411, 431)},
        # Atmabodha Mula
        "study-text-000384": "/images/vmission/publications/study-text-ab-mula.jpg",
        "study-text-000385": "/images/vmission/publications/study-text-ab-mula.jpg",
        # Atmabodha Vyakhyana / Bhaja Govindam Vyakhyana
        "study-text-000392": "/images/vmission/publications/study-text-ab-vyakhya.jpg",
        # Drik Drishya Viveka Mula
        "study-text-000393": "/images/vmission/publications/study-text-ddv-mula.jpg",
        # Laghu Vakya Vritti Mula
        "study-text-000396": "/images/vmission/publications/study-text-lvv-mula.jpg",
        "study-text-000397": "/images/vmission/publications/study-text-lvv-mula.jpg",
        # Sadhana Panchakam Mula
        "study-text-000402": "/images/vmission/publications/study-text-sp-mula.png",
        "study-text-000403": "/images/vmission/publications/study-text-sp-mula.png",
        # Tattva Bodha Mula
        "study-text-000404": "/images/vmission/publications/study-text-tb-mula.jpg",
        # Upadesha Saram
        "study-text-000405": "/images/vmission/publications/study-text-upadesha-saram.jpg",
    }

    # 2. Title cleanups for uncleaned scrape titles
    title_cleanups = {
        "study-text-000406": "Study Text: Amritbindu Upanishad",
        "study-text-000407": "Study Text: Katha Upanishad 1-1",
        "study-text-000408": "Study Text: Katha Upanishad 1-3",
        "study-text-000409": "Study Text: Mundaka Upanishad 3-2",
        "study-text-000410": "Study Text: Mandukya Upanishad 2",
        # VSN Titles (clean up duplicate anchor text)
        "study-text-000411": "Vishnu Sahasranaam — Stotras 1 to 100 [Archive.org]",
        "study-text-000412": "Vishnu Sahasranaam — Stotras 1 to 100 [Google Drive]",
        "study-text-000413": "Vishnu Sahasranaam — Stotras 101 to 200 [Archive.org]",
        "study-text-000414": "Vishnu Sahasranaam — Stotras 101 to 200 [Google Drive]",
        "study-text-000415": "Vishnu Sahasranaam — Stotras 201 to 300 [Archive.org]",
        "study-text-000416": "Vishnu Sahasranaam — Stotras 201 to 300 [Google Drive]",
        "study-text-000417": "Vishnu Sahasranaam — Stotras 301 to 400 [Archive.org]",
        "study-text-000418": "Vishnu Sahasranaam — Stotras 301 to 400 [Google Drive]",
        "study-text-000419": "Vishnu Sahasranaam — Stotras 401 to 500 [Archive.org]",
        "study-text-000420": "Vishnu Sahasranaam — Stotras 401 to 500 [Google Drive]",
        "study-text-000421": "Vishnu Sahasranaam — Stotras 501 to 600 [Archive.org]",
        "study-text-000422": "Vishnu Sahasranaam — Stotras 501 to 600 [Google Drive]",
        "study-text-000423": "Vishnu Sahasranaam — Stotras 601 to 700 [Archive.org]",
        "study-text-000424": "Vishnu Sahasranaam — Stotras 601 to 700 [Google Drive]",
        "study-text-000425": "Vishnu Sahasranaam — Stotras 701 to 800 [Archive.org]",
        "study-text-000426": "Vishnu Sahasranaam — Stotras 701 to 800 [Google Drive]",
        "study-text-000427": "Vishnu Sahasranaam — Stotras 801 to 900 [Archive.org]",
        "study-text-000428": "Vishnu Sahasranaam — Stotras 801 to 900 [Google Drive]",
        "study-text-000429": "Vishnu Sahasranaam — Stotras 901 to 1000 [Archive.org]",
        "study-text-000430": "Vishnu Sahasranaam — Stotras 901 to 1000 [Google Drive]",
    }

    updated_count = 0
    for p in pubs:
        pid = p["id"]
        # Apply cover enrichment if currently empty or missing
        if pid in cover_enrichments and not p.get("coverImage"):
            cov = cover_enrichments[pid]
            p["coverImage"] = cov
            p["localCover"] = cov
            updated_count += 1
        # Apply title cleanup if matched
        if pid in title_cleanups:
            p["title"] = title_cleanups[pid]

    print(f"Updated {updated_count} existing baseline records with verified cover images and cleaned titles.")

    # 3. Define the 7 confirmed missing publications from WordPress Page 7575 (E Books)
    new_batch2_records = [
        {
            "id": "book-000434",
            "canonicalId": "canonical-000434",
            "type": "E-Books",
            "title": "Articles on Gita (English)",
            "author": "Swami Atmananda Saraswati",
            "year": 2022,
            "coverImage": "/images/vmission/publications/ebook-gita.jpg",
            "localCover": "/images/vmission/publications/ebook-gita.jpg",
            "language": "English",
            "downloadUrl": "http://u.pc.cd/QXHotalK",
            "mirrors": {
                "pcloud": "http://u.pc.cd/QXHotalK"
            },
            "description": "Exposition and illuminating philosophical essays on the Shrimad Bhagavad Gita by Pujya Guruji Swami Atmananda Saraswati.",
            "is_published": True
        },
        {
            "id": "book-000435",
            "canonicalId": "canonical-000435",
            "type": "E-Books",
            "title": "Email Excerpts (Pujya Guruji)",
            "author": "Swami Atmananda Saraswati",
            "year": 2022,
            "coverImage": "/images/vmission/publications/ebook-email.jpg",
            "localCover": "/images/vmission/publications/ebook-email.jpg",
            "language": "English",
            "downloadUrl": "http://u.pc.cd/ETH",
            "mirrors": {
                "pcloud": "http://u.pc.cd/ETH"
            },
            "description": "Spiritual guidance, seeker inquiries, and scriptural correspondence excerpts penned by Pujya Guruji Swami Atmananda Saraswati.",
            "is_published": True
        },
        {
            "id": "study-text-000436",
            "canonicalId": "canonical-000436",
            "type": "Study & Chant Texts",
            "title": "Shiva Mahimna Stotram (शिव महिम्न: स्तोत्रम्)",
            "author": "Pushpadanta / Traditional Acharyas",
            "year": 2022,
            "coverImage": "/images/vmission/publications/study-text-shiv-mahimna.jpg",
            "localCover": "/images/vmission/publications/study-text-shiv-mahimna.jpg",
            "language": "Sanskrit / Hindi",
            "downloadUrl": "http://u.pc.cd/UllitalK",
            "mirrors": {
                "pcloud": "http://u.pc.cd/UllitalK"
            },
            "description": "Celebrated hymn of praise composed by Gandharva Pushpadanta in adoration of Lord Shiva with study commentary notes.",
            "is_published": True
        },
        {
            "id": "study-text-000437",
            "canonicalId": "canonical-000437",
            "type": "Study & Chant Texts",
            "title": "Katha Manjari (कथा मञ्जरी)",
            "author": "Swami Atmananda Saraswati",
            "year": 2022,
            "coverImage": "/images/vmission/publications/study-text-katha-manjari.jpg",
            "localCover": "/images/vmission/publications/study-text-katha-manjari.jpg",
            "language": "Hindi",
            "downloadUrl": "http://u.pc.cd/lV9",
            "mirrors": {
                "pcloud": "http://u.pc.cd/lV9"
            },
            "description": "Spiritual stories, parables, and allegories illustrative of non-dual Advaita Vedanta philosophy.",
            "is_published": True
        },
        {
            "id": "study-text-000438",
            "canonicalId": "canonical-000440",
            "type": "Study & Chant Texts",
            "title": "Shiva Upasana (शिव उपासना)",
            "author": "Traditional / Swami Atmananda Saraswati",
            "year": 2022,
            "coverImage": "/images/vmission/publications/study-text-shiv-upasana.jpg",
            "localCover": "/images/vmission/publications/study-text-shiv-upasana.jpg",
            "language": "Hindi / Sanskrit",
            "downloadUrl": "http://u.pc.cd/iVectalK",
            "mirrors": {
                "pcloud": "http://u.pc.cd/iVectalK"
            },
            "description": "Sacred sadhana guide, contemplative liturgy, and hymns for the inner contemplative worship of Lord Shiva.",
            "is_published": True
        },
        {
            "id": "study-text-000439",
            "canonicalId": "canonical-000441",
            "type": "Study & Chant Texts",
            "title": "Vairagya Sandipani (वैराग्य सन्दीपनी)",
            "author": "Goswami Tulsidas / Commentary by Swami Atmananda Saraswati",
            "year": 2022,
            "coverImage": "/images/vmission/publications/study-text-vairagya-sandipani.jpg",
            "localCover": "/images/vmission/publications/study-text-vairagya-sandipani.jpg",
            "language": "Hindi",
            "downloadUrl": "http://u.pc.cd/ThcctalK",
            "mirrors": {
                "pcloud": "http://u.pc.cd/ThcctalK"
            },
            "description": "Devotional treatise on dispassion, discrimination, and spiritual awakening composed by Mahakavi Goswami Tulsidas.",
            "is_published": True
        },
        {
            "id": "study-text-000440",
            "canonicalId": "canonical-000442",
            "type": "Study & Chant Texts",
            "title": "Vibhishana Gita (विभीषण गीता)",
            "author": "Goswami Tulsidas (Ramcharitmanas)",
            "year": 2022,
            "coverImage": "/images/vmission/publications/study-text-vibhishana-gita.jpg",
            "localCover": "/images/vmission/publications/study-text-vibhishana-gita.jpg",
            "language": "Hindi / Sanskrit",
            "downloadUrl": "http://u.pc.cd/OXartalK",
            "mirrors": {
                "pcloud": "http://u.pc.cd/OXartalK"
            },
            "description": "The sacred Dharma Ratha discourse from Ramcharitmanas Lanka Kanda where Lord Rama explains the armor of righteousness to Vibhishana.",
            "is_published": True
        }
    ]

    # Verify that all 7 cover images exist on disk
    for r in new_batch2_records:
        rel_p = r["coverImage"].lstrip("/").replace("/", os.sep)
        full_p = os.path.join(PUBLIC_DIR, rel_p)
        assert os.path.exists(full_p), f"Cover missing for {r['id']}: {full_p}"

    # Filter out if already present
    existing_ids = set(p["id"] for p in pubs)
    to_add = [r for r in new_batch2_records if r["id"] not in existing_ids]
    print(f"Adding {len(to_add)} new verified records from page 7575.")

    combined_pubs = pubs + to_add
    print(f"Total publications after Batch 2: {len(combined_pubs)}")

    # Format array
    formatted_json = json.dumps(combined_pubs, indent=2, ensure_ascii=False)

    prefix_code = existing_ts[:start_idx]
    suffix_code = existing_ts[end_idx:]

    # Update header comment
    sandesh_total = sum(1 for p in combined_pubs if p["type"] == "Vedanta Sandesh")
    piyush_total = sum(1 for p in combined_pubs if p["type"] == "Vedanta Piyush")
    ebooks_total = sum(1 for p in combined_pubs if p["type"] == "E-Books")
    study_total = sum(1 for p in combined_pubs if p["type"] == "Study & Chant Texts")

    prefix_code = re.sub(
        r"// Total Canonical Entities: [^\n]+",
        f"// Total Canonical Entities: {len(combined_pubs)} (Sandesh: {sandesh_total}, Piyush: {piyush_total}, Books: {ebooks_total}, Study Texts: {study_total})",
        prefix_code
    )

    new_ts_content = prefix_code + formatted_json + suffix_code

    with open(DEST_TS_PATH, "w", encoding="utf-8") as f:
        f.write(new_ts_content)

    print(f"Successfully updated {DEST_TS_PATH}!")
    print(f"Breakdown: {sandesh_total} Sandesh, {piyush_total} Piyush, {ebooks_total} E-Books, {study_total} Study Texts. Total: {len(combined_pubs)}")

if __name__ == "__main__":
    run_batch2()

