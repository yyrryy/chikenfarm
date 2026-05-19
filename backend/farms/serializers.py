from rest_framework import serializers

from .models import Farm, House


class HouseSerializer(serializers.ModelSerializer):
    class Meta:
        model = House
        fields = [
            'id',
            'farm',
            'name',
            'capacity',
            'notes',
            'is_active',
            'created_at',
        ]
        read_only_fields = ['created_at']


class FarmSerializer(serializers.ModelSerializer):
    houses = HouseSerializer(many=True, read_only=True)

    class Meta:
        model = Farm
        fields = [
            'id',
            'name',
            'location',
            'owner_name',
            'phone',
            'is_active',
            'created_at',
            'houses',
        ]
        read_only_fields = ['created_at']
