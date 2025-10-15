#include <ESP8266WiFi.h>
#include <WiFiUdp.h>
#include "FirebaseESP8266.h"
#include <ESP8266WiFi.h>
#include <DateTime.h>

const int VAL_PROBE1 = A0;
const int VAL_PROBE2 = A1;
const int VAL_PROBE3 = A2;
const int VAL_PROBE4 = A3;// Analog pin 0
const int BUZZER_PIN = 2; // Digital pin for buzzer
const int WATER_LEVEL = 850;
const int CRITICAL_LOW = 200;  // Critical low level
const int CRITICAL_HIGH = 900; // Critical high level 

#define FIREBASE_HOST "*******************"
#define FIREBASE_AUTH "*************"
#define WIFI_SSID "*********"
#define WIFI_PASSWORD "**********"

FirebaseData firebaseData;

void setup()
{
 Serial.begin(115200);
 pinMode(BUZZER_PIN, OUTPUT);
Firebase.begin(FIREBASE_HOST, FIREBASE_AUTH);

  WiFi.begin(WIFI_SSID, WIFI_PASSWORD);
  Serial.print("Connecting to Wi-Fi");
  while (WiFi.status() != WL_CONNECTED)
  {
    Serial.print(".");
    delay(300);
  }
  Serial.println();
  Serial.print("Connected with IP: ");
  Serial.println(WiFi.localIP());
  Serial.println();

  Firebase.reconnectWiFi(true);
}

void loop()
{ 
  
  int val1 = analogRead(VAL_PROBE1);
  int val2 = analogRead(VAL_PROBE2);
  int val3 = analogRead(VAL_PROBE3);
  int val4 = analogRead(VAL_PROBE4);

  // Check for critical levels and trigger alarm
  bool alarmTriggered = checkCriticalLevels(val1, val2, val3, val4);
  
  Firebase.setInt("WaterLevel1",val1);
  Firebase.setInt("WaterLevel2",val2);
  Firebase.setInt("WaterLevel3",val3);
  Firebase.setInt("WaterLevel4",val4);
  Firebase.setBool("AlarmStatus", alarmTriggered);
  
  delay(3000);    
}

bool checkCriticalLevels(int val1, int val2, int val3, int val4) {
  bool critical = false;
  
  if (val1 < CRITICAL_LOW || val1 > CRITICAL_HIGH ||
      val2 < CRITICAL_LOW || val2 > CRITICAL_HIGH ||
      val3 < CRITICAL_LOW || val3 > CRITICAL_HIGH ||
      val4 < CRITICAL_LOW || val4 > CRITICAL_HIGH) {
    critical = true;
    triggerAlarm();
  } else {
    digitalWrite(BUZZER_PIN, LOW); // Turn off buzzer
  }
  
  return critical;
}

void triggerAlarm() {
  // Sound buzzer in pattern
  for(int i = 0; i < 3; i++) {
    digitalWrite(BUZZER_PIN, HIGH);
    delay(200);
    digitalWrite(BUZZER_PIN, LOW);
    delay(200);
  }
}
