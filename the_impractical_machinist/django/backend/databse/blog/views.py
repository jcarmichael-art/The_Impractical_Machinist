from django.shortcuts import render
from django.http import JsonResponse
from .models import BlogPost

# Create your views here.
def blog(request):
    first_five = BlogPost.getpost(1,6)
    
    return JsonResponse(first_five, safe=False)
