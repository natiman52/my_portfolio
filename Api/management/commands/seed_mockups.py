from django.core.management.base import BaseCommand

from Api.models import Mockup, Work


HERO_COPY = {
    "Share Me": {
        "subtitle": "SOCIAL APP",
        "description": "A photo-sharing experience built for fast browsing and simple interaction.",
        "cta_label": "VIEW PROJECT",
    },
    "MyEccomerce": {
        "subtitle": "ECOMMERCE",
        "description": "A storefront for small businesses with product discovery and a clean checkout flow.",
        "cta_label": "VIEW PROJECT",
    },
    "WeatherApp": {
        "subtitle": "WEB APP",
        "description": "A weather dashboard with a focused layout and readable forecast details.",
        "cta_label": "VIEW PROJECT",
    },
}


class Command(BaseCommand):
    help = "Seed mockup records from existing work and about images."

    def handle(self, *args, **options):
        if Mockup.objects.exists():
            self.stdout.write(self.style.WARNING("Mockups already exist. Skipping seed."))
            return

        works = list(Work.objects.all().order_by("id"))
        created = 0

        for index, work in enumerate(works[:3]):
            copy = HERO_COPY.get(work.title, {})
            Mockup.objects.create(
                title=work.title,
                subtitle=copy.get("subtitle", "PROJECT"),
                description=copy.get("description", work.description),
                image=work.image,
                link=work.projectLink,
                cta_label=copy.get("cta_label", "VIEW PROJECT"),
                placement="hero",
                order=index,
                is_featured=True,
            )
            created += 1

        about_sources = []
        for work in works:
            about_sources.append(
                {
                    "title": work.title,
                    "subtitle": "WORK",
                    "description": work.description,
                    "image": work.image,
                    "link": work.projectLink,
                }
            )

        extra_images = [
            ("about/about01.png", "Web Development"),
            ("about/mid.jpg", "UI/UX Design"),
            ("about/7044158.jpg", "API Integration"),
            ("about/6666912.jpg", "Ecommerce"),
            ("work/about03.png", "Interface Study"),
            ("work/images_1.jfif", "Product Visual"),
        ]
        for path, title in extra_images:
            about_sources.append(
                {
                    "title": title,
                    "subtitle": "MOCKUP",
                    "description": "",
                    "image": path,
                    "link": "",
                }
            )

        for index, item in enumerate(about_sources):
            Mockup.objects.create(
                title=item["title"],
                subtitle=item["subtitle"],
                description=item["description"],
                image=item["image"],
                link=item["link"],
                cta_label="EXPLORE",
                placement="about",
                order=index,
                is_featured=True,
            )
            created += 1

        self.stdout.write(self.style.SUCCESS(f"Created {created} mockups."))
