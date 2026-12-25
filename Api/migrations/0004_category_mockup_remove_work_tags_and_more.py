from django.db import migrations, models
from django.utils.text import slugify


TAG_TO_CATEGORIES = {
    "UI/UX design": ["Design", "Web"],
    "Eccomerce": ["Web"],
    "Social Apps": ["Web", "Systems"],
}

DEFAULT_CATEGORIES = ["Web", "Design", "Systems"]


def migrate_tags_to_categories(apps, schema_editor):
    Work = apps.get_model("Api", "Work")
    Category = apps.get_model("Api", "Category")

    categories = {}
    for name in DEFAULT_CATEGORIES:
        category, _ = Category.objects.get_or_create(
            name=name,
            defaults={"slug": slugify(name)},
        )
        categories[name] = category

    for work in Work.objects.all():
        tag = getattr(work, "tags", "") or ""
        mapped = TAG_TO_CATEGORIES.get(tag, ["Web"])
        work.categories.set([categories[name] for name in mapped if name in categories])


def reverse_categories_to_tags(apps, schema_editor):
    Work = apps.get_model("Api", "Work")
    for work in Work.objects.all():
        names = list(work.categories.values_list("name", flat=True))
        if "Design" in names:
            work.tags = "UI/UX design"
        elif "Systems" in names:
            work.tags = "Social Apps"
        else:
            work.tags = "Eccomerce"
        work.save(update_fields=["tags"])


class Migration(migrations.Migration):

    dependencies = [
        ("Api", "0003_rename_abouts_about_rename_brands_brand_and_more"),
    ]

    operations = [
        migrations.CreateModel(
            name="Category",
            fields=[
                (
                    "id",
                    models.BigAutoField(
                        auto_created=True,
                        primary_key=True,
                        serialize=False,
                        verbose_name="ID",
                    ),
                ),
                ("name", models.CharField(max_length=50, unique=True)),
                ("slug", models.SlugField(blank=True, max_length=60, unique=True)),
            ],
            options={
                "verbose_name_plural": "categories",
                "ordering": ["name"],
            },
        ),
        migrations.CreateModel(
            name="Mockup",
            fields=[
                (
                    "id",
                    models.BigAutoField(
                        auto_created=True,
                        primary_key=True,
                        serialize=False,
                        verbose_name="ID",
                    ),
                ),
                ("title", models.CharField(max_length=120)),
                ("subtitle", models.CharField(blank=True, max_length=160)),
                ("description", models.TextField(blank=True)),
                ("image", models.ImageField(upload_to="mockups/")),
                ("link", models.URLField(blank=True, max_length=250)),
                (
                    "cta_label",
                    models.CharField(blank=True, default="View Project", max_length=50),
                ),
                (
                    "placement",
                    models.CharField(
                        choices=[
                            ("hero", "Hero"),
                            ("about", "About"),
                            ("gallery", "Gallery"),
                        ],
                        default="gallery",
                        max_length=20,
                    ),
                ),
                ("order", models.PositiveIntegerField(default=0)),
                ("is_featured", models.BooleanField(default=True)),
            ],
            options={
                "ordering": ["order", "id"],
            },
        ),
        migrations.AlterField(
            model_name="contact",
            name="message",
            field=models.CharField(max_length=500),
        ),
        migrations.AlterField(
            model_name="skill",
            name="bgColor",
            field=models.CharField(blank=True, max_length=50),
        ),
        migrations.AlterField(
            model_name="work",
            name="description",
            field=models.TextField(),
        ),
        migrations.AlterField(
            model_name="work",
            name="title",
            field=models.CharField(max_length=120),
        ),
        migrations.AddField(
            model_name="work",
            name="categories",
            field=models.ManyToManyField(
                blank=True, related_name="works", to="Api.category"
            ),
        ),
        migrations.RunPython(migrate_tags_to_categories, reverse_categories_to_tags),
        migrations.RemoveField(
            model_name="work",
            name="tags",
        ),
    ]
