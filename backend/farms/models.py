from django.db import models


class Farm(models.Model):
    name = models.CharField(max_length=120)
    location = models.CharField(max_length=255, blank=True)
    owner_name = models.CharField(max_length=120, blank=True)
    phone = models.CharField(max_length=40, blank=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['name']

    def __str__(self):
        return self.name


class House(models.Model):
    farm = models.ForeignKey(Farm, related_name='houses', on_delete=models.CASCADE)
    name = models.CharField(max_length=120)
    capacity = models.PositiveIntegerField(default=0)
    notes = models.TextField(blank=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['farm__name', 'name']
        unique_together = ['farm', 'name']

    def __str__(self):
        return f'{self.farm.name} - {self.name}'

# Create your models here.
