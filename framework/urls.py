"""
URL configuration for framework project.
"""
from django.contrib import admin
from django.urls import path, include, re_path
from django.conf import settings
from django.views.generic import TemplateView
from django.views.static import serve
from django.conf.urls.static import static

DIST_DIR = settings.BASE_DIR / "dist"

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/", include("Api.urls")),
    path("robots.txt", serve, {"document_root": DIST_DIR, "path": "robots.txt"}),
    path("sitemap.xml", serve, {"document_root": DIST_DIR, "path": "sitemap.xml"}),
    path("favicon.svg", serve, {"document_root": DIST_DIR, "path": "favicon.svg"}),
    path("cv.pdf", serve, {"document_root": DIST_DIR, "path": "cv.pdf"}),
]
urlpatterns += [
    re_path(r"^media/(?P<path>.*)$", serve, {"document_root": settings.MEDIA_ROOT}),
]
if settings.DEBUG:
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)

urlpatterns += [
    re_path(
        r"^(?!api/|admin/|media/|static/|robots\.txt|sitemap\.xml|favicon\.svg|cv\.pdf).*$",
        TemplateView.as_view(template_name="index.html"),
    ),
]
