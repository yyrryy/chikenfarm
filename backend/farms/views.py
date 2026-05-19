from rest_framework.viewsets import ModelViewSet

from .models import Farm, House
from .serializers import FarmSerializer, HouseSerializer


class FarmViewSet(ModelViewSet):
    queryset = Farm.objects.prefetch_related('houses')
    serializer_class = FarmSerializer


class HouseViewSet(ModelViewSet):
    queryset = House.objects.select_related('farm')
    serializer_class = HouseSerializer

# Create your views here.
