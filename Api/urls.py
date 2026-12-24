from django.urls import path

from .views import (
    AboutFetch,
    BrandFetch,
    CategoryFetch,
    Get_Token,
    MockupFetch,
    PostContact,
    SkiilFetch,
    TagFetch,
    TestimonialFetch,
    WorkExperienceFetch,
    WorkFetch,
    home,
)

urlpatterns = [
    path("", home),
    path("get_token/", Get_Token),
    path("about/", AboutFetch),
    path("work/", WorkFetch),
    path("work-experiance/", WorkExperienceFetch),
    path("skill/", SkiilFetch),
    path("brand/", BrandFetch),
    path("testimonial/", TestimonialFetch),
    path("category/", CategoryFetch),
    path("tag/", TagFetch),
    path("mockup/", MockupFetch),
    path("contact/", PostContact.as_view()),
]
