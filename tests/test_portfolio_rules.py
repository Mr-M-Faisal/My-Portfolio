"""Check published portfolio assets and the content that references them."""
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
PROJECTS = (ROOT / "src/components/portfolio/Projects.tsx").read_text(encoding="utf-8")


class PortfolioRules(unittest.TestCase):
    def test_certificate_assets(self):
        section = (ROOT / "src/components/portfolio/Certificates.tsx").read_text(encoding="utf-8")
        files = re.findall(r'file:\s*"([^"]+)"', section)
        self.assertTrue({"decode-lab", "cyber-workshop"}.issubset(files))
        for name in files:
            base = PUBLIC / "certificates" / name
            for width, limit in [(480, 40_000), (960, 100_000)]:
                preview = base.with_name(f"{name}-{width}.webp").read_bytes()
                self.assertEqual(preview[8:12], b"WEBP")
                self.assertLess(len(preview), limit)
            placeholder = ROOT / "src/assets/certificates" / f"{name}.webp"
            self.assertLess(placeholder.stat().st_size, 1_024)
            self.assertTrue(base.with_suffix(".pdf").read_bytes().startswith(b"%PDF-"))

    def test_academic_navigation(self):
        components = ROOT / "src/components/portfolio"
        nav = (components / "Nav.tsx").read_text(encoding="utf-8")
        routes = ROOT / "src/routes"
        for name in ("Certificates", "Research"):
            section = (components / f"{name}.tsx").read_text(encoding="utf-8")
            self.assertIn(f'id="{name.lower()}"', section)
            self.assertIn(f'href: "/{name.lower()}"', nav)
            route = (routes / f"{name.lower()}.tsx").read_text(encoding="utf-8")
            self.assertIn(f'createFileRoute("/{name.lower()}")', route)

    def test_project_images(self):
        images = re.findall(r'src:\s*"(/images/projects/[^"]+)"', PROJECTS)
        self.assertEqual(len(images), len(re.findall(r"featured:\s*true", PROJECTS)))
        for name in ("smart-safar", "cloudpulse", "rescuegrid"):
            self.assertIn(f"/images/projects/{name}.webp", images)
        for image in images:
            self.assertEqual((PUBLIC / image.lstrip("/")).read_bytes()[8:12], b"WEBP")

    def test_project_links(self):
        repos = re.findall(r'repositoryUrl:\s*"([^"]+)"', PROJECTS)
        for slug in ("Smart-Public-Transit-Tracking-System", "CloudPulse", "RescueGrid", "My-Portfolio"):
            self.assertIn("https://github.com/Mr-M-Faisal/" + slug, repos)
        self.assertNotIn("https://github.com/Mr-M-Faisal", repos)
        self.assertNotIn("Coming soon", PROJECTS)

    def test_cv(self):
        pdf = (PUBLIC / "cv-muhammad-faisal.pdf").read_bytes()
        self.assertTrue(pdf.startswith(b"%PDF-"))
        self.assertIn(b"%%EOF", pdf[-1024:])


if __name__ == "__main__":
    unittest.main()
