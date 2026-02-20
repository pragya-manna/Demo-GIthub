from fastapi import FastAPI
from pydantic import BaseModel
import google.generativeai as genai
import requests
import os
from dotenv import load_dotenv

load_dotenv()

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

app = FastAPI()

model = genai.GenerativeModel("gemini-pro")


class Profile(BaseModel):
    github: str


def get_github_data(username):
    url = f"https://api.github.com/users/{username}/repos"
    res = requests.get(url)
    return res.json()


@app.post("/analyze")
def analyze(profile: Profile):
    print("INPUT:", profile.github)

    username = profile.github.split("/")[-1]
    print("USERNAME:", username)

    repos = get_github_data(username)
    print("REPOS:", repos)

    repo_names = [r["name"] for r in repos if "name" in r]
    print("REPO NAMES:", repo_names)

    prompt = f"""
    Analyze this GitHub profile:

    Username: {username}
    Repositories: {repo_names}

    Give feedback:
    - Strengths
    - Weaknesses
    - Suggestions
    """

    response = model.generate_content(prompt)

    print("AI RESPONSE:", response.text)

    return {"analysis": response.text}
