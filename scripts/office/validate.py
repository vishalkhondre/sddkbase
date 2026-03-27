#!/usr/bin/env python3
"""Validate DOCX files for structural integrity.

Usage: python scripts/office/validate.py <file1.docx> [file2.docx ...]

Checks:
  - File exists and is a valid ZIP archive (DOCX = ZIP)
  - Contains required OpenXML parts (document.xml, [Content_Types].xml)
  - XML is well-formed (no corruption from bad hex colors, etc.)
  - File size is reasonable (> 1KB, < 50MB)
"""

import sys
import os
import zipfile
import xml.etree.ElementTree as ET
import glob


def validate_docx(filepath):
    errors = []
    warnings = []

    # Check file exists
    if not os.path.exists(filepath):
        return [f"File not found: {filepath}"], []

    # Check file size
    size = os.path.getsize(filepath)
    if size < 1024:
        errors.append(f"File too small ({size} bytes) — likely empty or corrupted")
    if size > 50 * 1024 * 1024:
        warnings.append(f"File very large ({size / 1024 / 1024:.1f} MB)")

    # Check it's a valid ZIP
    if not zipfile.is_zipfile(filepath):
        errors.append("Not a valid ZIP archive (DOCX files are ZIP-based)")
        return errors, warnings

    try:
        with zipfile.ZipFile(filepath, 'r') as zf:
            names = zf.namelist()

            # Check required parts
            if '[Content_Types].xml' not in names:
                errors.append("Missing [Content_Types].xml — not a valid DOCX")

            doc_xml = None
            for name in names:
                if name.endswith('document.xml'):
                    doc_xml = name
                    break

            if doc_xml is None:
                errors.append("Missing document.xml — not a valid DOCX")
            else:
                # Parse document.xml to check for XML well-formedness
                try:
                    with zf.open(doc_xml) as f:
                        ET.parse(f)
                except ET.ParseError as e:
                    errors.append(f"Malformed XML in {doc_xml}: {e}")

            # Check for corrupt entries
            bad = zf.testzip()
            if bad is not None:
                errors.append(f"Corrupt ZIP entry: {bad}")

    except zipfile.BadZipFile as e:
        errors.append(f"Corrupt ZIP file: {e}")
    except Exception as e:
        errors.append(f"Unexpected error: {e}")

    return errors, warnings


def main():
    if len(sys.argv) < 2:
        print("Usage: python validate.py <file1.docx> [file2.docx ...]")
        sys.exit(1)

    # Expand glob patterns
    files = []
    for arg in sys.argv[1:]:
        expanded = glob.glob(arg)
        if expanded:
            files.extend(expanded)
        else:
            files.append(arg)

    total_errors = 0
    for filepath in files:
        errors, warnings = validate_docx(filepath)

        if errors:
            print(f"FAIL  {filepath}")
            for e in errors:
                print(f"  ERROR: {e}")
            total_errors += len(errors)
        else:
            print(f"PASS  {filepath}")

        for w in warnings:
            print(f"  WARN: {w}")

    if total_errors > 0:
        print(f"\n{total_errors} error(s) found across {len(files)} file(s)")
        sys.exit(1)
    else:
        print(f"\nAll {len(files)} file(s) passed validation")
        sys.exit(0)


if __name__ == '__main__':
    main()
