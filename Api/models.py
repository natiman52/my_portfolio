from django.db import models
from django.utils.text import slugify


class Testimonal(models.Model):
    name = models.CharField(max_length=50)
    campany = models.CharField(max_length=50)
    image = models.ImageField(upload_to="Testimonals/")
    feedback = models.TextField()

    def __str__(self):
        return self.name


class About(models.Model):
    title = models.CharField(max_length=100)
    description = models.TextField()
    image = models.ImageField(upload_to="about/")

    def __str__(self):
        return self.title


class Brand(models.Model):
    name = models.CharField(max_length=50)
    image = models.ImageField(upload_to="Brands/")

    def __str__(self):
        return self.name


class Contact(models.Model):
    name = models.CharField(max_length=50)
    email = models.EmailField()
    message = models.CharField(max_length=500)

    def __str__(self):
        return f"{self.name} <{self.email}>"


class Category(models.Model):
    name = models.CharField(max_length=50, unique=True)
    slug = models.SlugField(max_length=60, unique=True, blank=True)

    class Meta:
        verbose_name_plural = "categories"
        ordering = ["name"]

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name


class Tag(models.Model):
    name = models.CharField(max_length=50, unique=True)
    slug = models.SlugField(max_length=60, unique=True, blank=True)

    class Meta:
        ordering = ["name"]

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name


class Mockup(models.Model):
    PLACEMENT_CHOICES = (
        ("hero", "Hero"),
        ("about", "About"),
        ("gallery", "Gallery"),
    )

    title = models.CharField(max_length=120)
    subtitle = models.CharField(max_length=160, blank=True)
    description = models.TextField(blank=True)
    image = models.ImageField(upload_to="mockups/")
    link = models.URLField(max_length=250, blank=True)
    cta_label = models.CharField(max_length=50, blank=True, default="View Project")
    placement = models.CharField(
        max_length=20, choices=PLACEMENT_CHOICES, default="gallery"
    )
    order = models.PositiveIntegerField(
        default=0,
        help_text="Lower numbers appear first in the hero and about sections.",
    )
    is_featured = models.BooleanField(default=True)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return self.title


class Work(models.Model):
    title = models.CharField(max_length=120)
    description = models.TextField()
    projectLink = models.URLField(max_length=250,null=True,blank=True)
    codeLink = models.URLField(max_length=250,null=True,blank=True)
    image = models.ImageField(upload_to="work/")
    categories = models.ManyToManyField(Category, related_name="works", blank=True)
    tags = models.ManyToManyField(Tag, related_name="works", blank=True)

    def __str__(self):
        return self.title


class WorkExperience(models.Model):
    name = models.CharField(max_length=50)
    campany = models.CharField(max_length=50)
    desc = models.CharField(max_length=50)

    def __str__(self):
        return f"{self.name} @ {self.campany}"


class Experience(models.Model):
    year = models.CharField(max_length=25)
    works = models.ManyToManyField(WorkExperience)

    def __str__(self):
        return self.year


class Skill(models.Model):
    name = models.CharField(max_length=50)
    bgColor = models.CharField(max_length=50, blank=True)
    icon = models.ImageField(upload_to="Skills/")

    def __str__(self):
        return self.name
