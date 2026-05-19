from django.db import models


class SensorDevice(models.Model):
    class DeviceType(models.TextChoices):
        TEMPERATURE = 'temperature', 'Temperature'
        HUMIDITY = 'humidity', 'Humidity'
        AMMONIA = 'ammonia', 'Ammonia'
        CO2 = 'co2', 'CO2'
        WATER_FLOW = 'water_flow', 'Water flow'
        FEED_LEVEL = 'feed_level', 'Feed level'
        LIGHT = 'light', 'Light'
        OTHER = 'other', 'Other'

    house = models.ForeignKey(
        'farms.House',
        related_name='sensor_devices',
        on_delete=models.CASCADE,
    )
    device_id = models.CharField(max_length=120, unique=True)
    name = models.CharField(max_length=120)
    device_type = models.CharField(
        max_length=40,
        choices=DeviceType.choices,
        default=DeviceType.OTHER,
    )
    unit = models.CharField(max_length=30, blank=True)
    is_active = models.BooleanField(default=True)
    last_seen_at = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['house__farm__name', 'house__name', 'name']

    def __str__(self):
        return f'{self.name} ({self.device_id})'


class SensorReading(models.Model):
    device = models.ForeignKey(
        SensorDevice,
        related_name='readings',
        on_delete=models.CASCADE,
    )
    metric = models.CharField(max_length=40)
    value = models.DecimalField(max_digits=10, decimal_places=3)
    unit = models.CharField(max_length=30, blank=True)
    recorded_at = models.DateTimeField()
    received_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-recorded_at']
        indexes = [
            models.Index(fields=['device', '-recorded_at']),
            models.Index(fields=['metric', '-recorded_at']),
        ]

    def __str__(self):
        return f'{self.device.device_id} {self.metric}={self.value}'

# Create your models here.
