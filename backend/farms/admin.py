from django.contrib import admin

from .models import Farm, House


@admin.register(Farm)
class FarmAdmin(admin.ModelAdmin):
    list_display = ['name', 'location', 'owner_name', 'phone', 'is_active']
    search_fields = ['name', 'location', 'owner_name', 'phone']
    list_filter = ['is_active']


@admin.register(House)
class HouseAdmin(admin.ModelAdmin):
    list_display = ['name', 'farm', 'capacity', 'is_active']
    search_fields = ['name', 'farm__name']
    list_filter = ['is_active', 'farm']

# Register your models here.
