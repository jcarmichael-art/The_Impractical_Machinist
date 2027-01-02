from django.db import models
from datetime import date

# Create your models here.
class BlogPost(models.Model):
    date = models.DateField()
    author = models.CharField(max_length=100)
    header = models.CharField(max_length=255)
    sections = models.JSONField(default=list, blank=True)

    @classmethod
    def getpost(cls, first: int, second:int):
        low = min(first, second)
        high = max(first, second)
        json = list(cls.objects.filter(id__range=(low, high)).order_by('id').values('id', 'author', 'header', 'sections'))
        return json
