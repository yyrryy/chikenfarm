from rest_framework.viewsets import ModelViewSet

from .models import SensorDevice, SensorReading
from .serializers import SensorDeviceSerializer, SensorReadingSerializer


class SensorDeviceViewSet(ModelViewSet):
    queryset = SensorDevice.objects.select_related('house', 'house__farm')
    serializer_class = SensorDeviceSerializer


class SensorReadingViewSet(ModelViewSet):
    queryset = SensorReading.objects.select_related('device', 'device__house')
    serializer_class = SensorReadingSerializer

# Create your views here.
