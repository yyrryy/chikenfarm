from rest_framework.routers import DefaultRouter

from .views import FarmViewSet, HouseViewSet

router = DefaultRouter()
router.register('farms', FarmViewSet)
router.register('houses', HouseViewSet)

urlpatterns = router.urls
