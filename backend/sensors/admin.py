from django.contrib import admin

from .models import SensorDevice, SensorReading


@admin.register(SensorDevice)
class SensorDeviceAdmin(admin.ModelAdmin):
    list_display = ['name', 'device_id', 'house', 'device_type', 'is_active', 'last_seen_at']
    search_fields = ['name', 'device_id', 'house__name', 'house__farm__name']
    list_filter = ['device_type', 'is_active']


@admin.register(SensorReading)
class SensorReadingAdmin(admin.ModelAdmin):
    list_display = ['device', 'metric', 'value', 'unit', 'recorded_at', 'received_at']
    search_fields = ['device__device_id', 'metric']
    list_filter = ['metric']
    date_hierarchy = 'recorded_at'

# Register your models here.
