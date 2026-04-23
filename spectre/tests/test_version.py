import os
from Spectre_interactives import Interactives
import spectre_project

def test_versioning() -> None:
    # Ensure __version__ matches version presented to the user
    assert spectre_project.__version__ in Interactives.run_cli("--version")
    # Ensure __init__ is single source of truth for __version__ in package
    # Temporarily allows Spectre.py so as to not trigger early upgrades
    found:list = Interactives.walk_Spectre_for_files_with(r'__version__ *= *')
    expected:list = [
        # Normalization is REQUIRED for Windows ( / vs \ )
        os.path.normpath("spectre_project/__init__.py"),
    ]
    # Sorting is REQUIRED for Mac
    assert sorted(found) == sorted(expected)
