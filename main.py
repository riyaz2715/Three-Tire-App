import os
from fastapi import FastAPI
from pymongo import MongoClient
from student import Student
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],   # allow all (for now)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


mongo_url = os.getenv("MONGO_URL", "mongodb://10.0.2.3:27017")

client = MongoClient(mongo_url)
#db_server=MongoClient("mongodb://admin:tiger@localhost:27017")
db=client["school"]
collection = db["students"]

@app.get("/")
def homePage():
    return "You are at home Page"

@app.post("/students")
def create_students(student: Student):
    if collection.find_one({"id": student.id}):
        return "Student with this id already exists"
    collection.insert_one(student.model_dump())
    return "Student created"

@app.get("/students")
def get_studentdetails():
    students = []
    for student in collection.find():
        student["_id"] = str(student["_id"])
        students.append(student)
    return students

@app.delete("/students/{id}")
def delete_student(id: int):
    if collection.find_one({"id": id}) :
         collection.delete_one({"id": id})
         return "Student deleted"
    return "Student not found"  
@app.post("/students/{id}")
def upadate_student(id: int, student: Student):
    if collection.find_one({"id": id}):
        collection.update_one({"id": id}, {"$set": student.model_dump()})
        return "Student updated"
    return "Student not found"