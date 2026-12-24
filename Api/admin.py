from django.contrib import admin

from .models import (
    About,
    Brand,
    Category,
    Contact,
    Experience,
    Mockup,
    Skill,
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
    filter_horizontal = ["categories"]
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


class AdminMockup(admin.ModelAdmin):
    list_display = ["title", "placement", "order", "is_featured"]
    list_filter = ["placement", "is_featured"]
    search_fields = ["title", "subtitle"]


admin.site.register(Mockup, AdminMockup)
