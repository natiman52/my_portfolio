from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework.views import APIView
from django.middleware.csrf import get_token

from .models import About, Brand, Category, Experience, Mockup, Skill, Tag, Testimonal, Work
from .serializer import (
    AboutSerailizer,
    BrandSerializer,
    CategorySerializer,
    ContactSerializer,
    MockupSerializer,
    SkillsSerializer,
    TagSerializer,
    TestimonalSerializer,
    WorkExperianceSerializer,
    WorkSerializer,
)


def _serialize(serializer_class, queryset, request, many=True):
    return serializer_class(queryset, many=many, context={"request": request})


@api_view(["GET"])
def Get_Token(request):
    token = get_token(request)
    return Response({"token": token})


@api_view(["GET"])
def home(request):
    data = _serialize(TestimonalSerializer, Testimonal.objects.all(), request)
    return Response(data.data)


@api_view(["GET"])
def AboutFetch(request):
    data = _serialize(AboutSerailizer, About.objects.all(), request)
    return Response(data.data)


@api_view(["GET"])
def WorkFetch(request):
    queryset = Work.objects.prefetch_related("categories", "tags").all()
    data = _serialize(WorkSerializer, queryset, request)
    return Response(data.data)


@api_view(["GET"])
def WorkExperienceFetch(request):
    data = _serialize(WorkExperianceSerializer, Experience.objects.all(), request)
    return Response(data.data)


@api_view(["GET"])
def SkiilFetch(request):
    data = _serialize(SkillsSerializer, Skill.objects.all(), request)
    return Response(data.data)


@api_view(["GET"])
def BrandFetch(request):
    data = _serialize(BrandSerializer, Brand.objects.all(), request)
    return Response(data.data)


@api_view(["GET"])
def TestimonialFetch(request):
    data = _serialize(TestimonalSerializer, Testimonal.objects.all(), request)
    return Response(data.data)


@api_view(["GET"])
def CategoryFetch(request):
    data = _serialize(CategorySerializer, Category.objects.all(), request)
    return Response(data.data)


@api_view(["GET"])
def TagFetch(request):
    data = _serialize(TagSerializer, Tag.objects.all(), request)
    return Response(data.data)


@api_view(["GET"])
def MockupFetch(request):
    queryset = Mockup.objects.all().order_by("order", "id")
    placement = request.query_params.get("placement")
    if placement:
        queryset = queryset.filter(placement=placement)
    featured = request.query_params.get("featured")
    if featured in {"1", "true", "True"}:
        queryset = queryset.filter(is_featured=True)
    data = _serialize(MockupSerializer, queryset, request)
    return Response(data.data)


class PostContact(APIView):
    permission_classes = ()
    authentication_classes = ()

    def post(self, request, *args, **kwargs):
        serializer = ContactSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=201)
        return Response(serializer.errors, status=400)
