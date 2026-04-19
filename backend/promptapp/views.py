# import json
# from django.http import JsonResponse
# from django.views.decorators.csrf import csrf_exempt
# from .models import Prompt


# @csrf_exempt
# def prompt_list_create(request):
#     if request.method == "GET":
#         prompts = list(
#             Prompt.objects.all().values(
#                 "id", "title", "complexity", "created_at"
#             )
#         )
#         return JsonResponse(prompts, safe=False)

#     elif request.method == "POST":
#         data = json.loads(request.body)

#         prompt = Prompt.objects.create(
#             title=data["title"],
#             content=data["content"],
#             complexity=data["complexity"]
#         )

#         return JsonResponse({
#             "id": prompt.id,
#             "message": "Prompt created successfully"
#         }, status=201)


# def prompt_detail(request, id):
#     try:
#         prompt = Prompt.objects.get(id=id)

#         return JsonResponse({
#             "id": prompt.id,
#             "title": prompt.title,
#             "content": prompt.content,
#             "complexity": prompt.complexity,
#             "created_at": prompt.created_at
#         })

#     except Prompt.DoesNotExist:
#         return JsonResponse({"error": "Prompt not found"}, status=404)

import json
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from .models import Prompt

# Temporary local counter (replace with Redis later)
view_store = {}


@csrf_exempt
def prompt_list_create(request):
    # GET /prompts/
    if request.method == "GET":
        prompts = list(
            Prompt.objects.all().values(
                "id",
                "title",
                "complexity",
                "created_at"
            )
        )
        return JsonResponse(prompts, safe=False)

    # POST /prompts/
    elif request.method == "POST":
        try:
            data = json.loads(request.body)

            title = data.get("title", "").strip()
            content = data.get("content", "").strip()
            complexity = data.get("complexity")

            # Validation
            if len(title) < 3:
                return JsonResponse(
                    {"error": "Title must be at least 3 characters"},
                    status=400
                )

            if len(content) < 20:
                return JsonResponse(
                    {"error": "Content must be at least 20 characters"},
                    status=400
                )

            if not isinstance(complexity, int) or complexity < 1 or complexity > 10:
                return JsonResponse(
                    {"error": "Complexity must be between 1 and 10"},
                    status=400
                )

            prompt = Prompt.objects.create(
                title=title,
                content=content,
                complexity=complexity
            )

            return JsonResponse(
                {
                    "message": "Prompt created successfully",
                    "id": prompt.id
                },
                status=201
            )

        except Exception as e:
            return JsonResponse({"error": str(e)}, status=400)

    return JsonResponse({"error": "Method not allowed"}, status=405)


def prompt_detail(request, id):
    # GET /prompts/<id>/
    if request.method == "GET":
        try:
            prompt = Prompt.objects.get(id=id)

            # Increment local counter
            key = str(id)
            view_store[key] = view_store.get(key, 0) + 1

            return JsonResponse(
                {
                    "id": prompt.id,
                    "title": prompt.title,
                    "content": prompt.content,
                    "complexity": prompt.complexity,
                    "created_at": prompt.created_at,
                    "view_count": view_store[key]
                }
            )

        except Prompt.DoesNotExist:
            return JsonResponse(
                {"error": "Prompt not found"},
                status=404
            )

    return JsonResponse({"error": "Method not allowed"}, status=405)