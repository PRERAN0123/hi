import cv2
import mediapipe as mp

mp_face = mp.solutions.face_mesh.FaceMesh()

cap = cv2.VideoCapture(0)
while True:
    ret, frame = cap.read()
    results = mp_face.process(cv2.cvtColor(frame, cv2.COLOR_BGR2RGB))

    if results.multi_face_landmarks:
        print("Face detected → analyzing vitals...")

    cv2.imshow("Monitor", frame)
    if cv2.waitKey(1) == ord('q'):
        break
