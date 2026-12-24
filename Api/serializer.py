from rest_framework.serializers import ImageField, ModelSerializer

from .models import (
    About,
    Brand,
    Category,
    Contact,
    Experience,
    Mockup,
    Skill,
    Tag,
    Testimonal,
    Work,
)


class TestimonalSerializer(ModelSerializer):
    image = ImageField(max_length=None, use_url=True, allow_null=True, required=False)

    class Meta:
        model = Testimonal
        fields = "__all__"


class AboutSerailizer(ModelSerializer):
    image = ImageField(max_length=None, use_url=True, allow_null=True, required=False)

    class Meta:
        model = About
        fields = "__all__"


class CategorySerializer(ModelSerializer):
    class Meta:
        model = Category
        fields = ["id", "name", "slug"]


class TagSerializer(ModelSerializer):
    class Meta:
        model = Tag
        fields = ["id", "name", "slug"]


class MockupSerializer(ModelSerializer):
    image = ImageField(max_length=None, use_url=True, allow_null=True, required=False)

    class Meta:
        model = Mockup
        fields = "__all__"


class WorkSerializer(ModelSerializer):
    image = ImageField(max_length=None, use_url=True, allow_null=True, required=False)
    categories = CategorySerializer(many=True, read_only=True)
    tags = TagSerializer(many=True, read_only=True)

    class Meta:
        model = Work
        fields = "__all__"


class WorkExperianceSerializer(ModelSerializer):
    class Meta:
        model = Experience
        fields = "__all__"
        depth = 1


class SkillsSerializer(ModelSerializer):
    icon = ImageField(max_length=None, use_url=True, allow_null=True, required=False)

    class Meta:
        model = Skill
        fields = "__all__"


class BrandSerializer(ModelSerializer):
    image = ImageField(max_length=None, use_url=True, allow_null=True, required=False)

    class Meta:
        model = Brand
        fields = "__all__"


class ContactSerializer(ModelSerializer):
    class Meta:
        model = Contact
        fields = "__all__"
