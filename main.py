# Funniest One-Line Review of Being Human Wins entry; writes output/entry.txt and $MAKEFUN_OUTPUT_DIR/entry.txt.
#!/usr/bin/env python3
from pathlib import Path
import os

line = "Stunning graphics and free will, but my knees forecast weather, sleep is a subscription, and nobody included a manual. ★★★☆☆"


def prepare_parent(file_path: Path) -> None:
    try:
        file_path.parent.mkdir(parents=True, exist_ok=True)
    except OSError as error:
        raise OSError(f"Failed to prepare {file_path}: {error}") from error


def write_or_verify(file_path: Path) -> None:
    try:
        file_path.write_text(line, encoding="utf-8")
    except OSError as write_error:
        try:
            if file_path.read_text(encoding="utf-8") == line:
                return
        except OSError as read_error:
            raise OSError(f"Failed to write or verify {file_path}: {read_error}") from write_error
        raise OSError(f"Failed to write or verify {file_path}: existing content differs") from write_error


repository_output = Path(__file__).resolve().parent / "output" / "entry.txt"
grader_dir = os.environ.get("MAKEFUN_OUTPUT_DIR") or "/output"
grader_output = Path(grader_dir) / "entry.txt"
prepare_parent(repository_output)
write_or_verify(repository_output)
prepare_parent(grader_output)
write_or_verify(grader_output)
print(len(line))
