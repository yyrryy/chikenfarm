from rest_framework import serializers

from .models import SensorDevice, SensorReading


class SensorDeviceSerializer(serializers.ModelSerializer):
    class Meta:
        model = SensorDevice
        fields = [
            'id',
            'house',
            'device_id',
            'name',
            'device_type',
            'unit',
            'is_active',
            'last_seen_at',
            'created_at',
        ]
        read_only_fields = ['created_at']


class SensorReadingSerializer(serializers.ModelSerializer):
    class Meta:
        model = SensorReading
        fields = [
            'id',
            'device',
            'metric',
            'value',
            'unit',
            'recorded_at',
            'received_at',
        ]
        read_only_fields = ['received_at']
