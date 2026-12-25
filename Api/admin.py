from django.contrib import admin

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
    WorkExperience,
)


class AdminTestmonies(admin.ModelAdmin):
    list_display = ["name", "campany"]


admin.site.register(Testimonal, AdminTestmonies)


class AdminWorkExperience(admin.ModelAdmin):
    list_display = ["name", "campany"]


admin.site.register(WorkExperience, AdminWorkExperience)


class AdminWorks(admin.ModelAdmin):
    list_display = ["title", "projectLink"]
    filter_horizontal = ["categories", "tags"]
    search_fields = ["title", "description"]


admin.site.register(Work, AdminWorks)


class AdminBrands(admin.ModelAdmin):
    list_display = ["name"]


admin.site.register(Brand, AdminBrands)


class AdminAbouts(admin.ModelAdmin):
    list_display = ["title"]


admin.site.register(About, AdminAbouts)


class AdminContacts(admin.ModelAdmin):
    list_display = ["name", "email"]


admin.site.register(Contact, AdminContacts)


class AdminSkills(admin.ModelAdmin):
    list_display = ["name", "bgColor"]


admin.site.register(Skill, AdminSkills)


class AdminExperiences(admin.ModelAdmin):
    list_display = ["year"]


admin.site.register(Experience, AdminExperiences)


class AdminCategory(admin.ModelAdmin):
    list_display = ["name", "slug"]
    prepopulated_fields = {"slug": ("name",)}


admin.site.register(Category, AdminCategory)


class AdminTag(admin.ModelAdmin):
    list_display = ["name", "slug"]
    prepopulated_fields = {"slug": ("name",)}
    search_fields = ["name"]


admin.site.register(Tag, AdminTag)


class AdminMockup(admin.ModelAdmin):
    list_display = ["title", "placement", "order", "is_featured"]
    list_editable = ["order"]
    list_filter = ["placement", "is_featured"]
    search_fields = ["title", "subtitle"]
    ordering = ["placement", "order", "id"]


admin.site.register(Mockup, AdminMockup)
