from django.urls import path
from .views import prompt_list_create, prompt_detail

urlpatterns = [
    path("prompts/", prompt_list_create),
    path("prompts/<int:id>/", prompt_detail),
]