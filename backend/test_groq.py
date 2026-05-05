import os
import sys
from groq import Groq
import traceback

api_key = os.getenv("GROQ_API_KEY", "").strip()
if not api_key:
    print("Error: GROQ_API_KEY is not set in environment.")
    sys.exit(1)

try:
    client = Groq(api_key=api_key)
    completion = client.chat.completions.create(
        model="llama3-8b-8192",
        messages=[{"role": "user", "content": "Hello"}],
    )
    print("Success:")
    print(completion.choices[0].message.content)
except Exception as e:
    print("Error:")
    traceback.print_exc()
