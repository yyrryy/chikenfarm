from rest_framework.routers import DefaultRouter

from .views import SensorDeviceViewSet, SensorReadingViewSet

router = DefaultRouter()
router.register('devices', SensorDeviceViewSet)
router.register('readings', SensorReadingViewSet)

urlpatterns = router.urls
