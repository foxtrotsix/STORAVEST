from datetime import datetime, timedelta
import pandas as pd
import random
import string

# Configuration
main_controllers = [
    "YBA_01", "YBA_02", "YBA_03", "YBA_04",
    "KCD_01", "KCD_02", "KCD_03",
    "NRP_01", "NRP_02", "NRP_03"
]

sensor_modules = {
    mc: [f"{mc}_{i:02d}" for i in range(1, 4)]
    for mc in main_controllers
}

# Extreme profiles that shuffle every minute
profiles = [
    {"humidity": (80, 95), "temperature": (35, 45), "co2": (1200, 2000)},
    {"humidity": (20, 35), "temperature": (15, 25), "co2": (300, 600)},
    {"humidity": (45, 65), "temperature": (24, 32), "co2": (600, 1000)},
    {"humidity": (10, 20), "temperature": (40, 50), "co2": (1800, 2500)},
    {"humidity": (60, 75), "temperature": (18, 24), "co2": (500, 900)},
]

def random_token(refresh=False):
    if refresh:
        base = ''.join(random.choices(string.ascii_lowercase + string.digits, k=7))
        return base + "==="
    return ''.join(random.choices(string.ascii_lowercase + string.digits, k=10))

# Assign initial profiles
controller_profiles = {}
for i, mc in enumerate(main_controllers):
    controller_profiles[mc] = profiles[i % len(profiles)]

# Token tracking per controller
controller_tokens = {
    mc: {
        "token": random_token(False),
        "count": 0
    }
    for mc in main_controllers
}

rows = []
start_time = datetime(2026, 5, 7, 8, 0, 0)

for idx in range(5000):
    current_time = start_time + timedelta(seconds=10 * idx)

    current_minute = int((current_time - start_time).total_seconds() // 60)

    # Shuffle profiles every minute
    if idx > 0 and current_time.second == 0:
        shuffled_profiles = random.sample(profiles * 2, len(main_controllers))
        for mc, profile in zip(main_controllers, shuffled_profiles):
            controller_profiles[mc] = profile

    # Random sensor OFF map every minute
    random.seed(current_minute)
    sensor_off_map = {
        mc: random.choice(sensor_modules[mc])
        for mc in main_controllers
    }

    # Random controller OFF every 2 minutes
    controller_off = None
    if current_minute % 2 == 0:
        random.seed(current_minute + 999)
        controller_off = random.choice(main_controllers)

    # Round robin
    mc = main_controllers[idx % len(main_controllers)]
    sm = sensor_modules[mc][(idx // len(main_controllers)) % 3]

    # MAIN CONTROLLER OFF
    if mc == controller_off:
        rows.append({
            "timestamp": current_time.strftime("%Y-%m-%d %H:%M:%S"),
            "main_controller_id": "ID_OFF",
            "sensor_module_id": "ID_OFF",
            "humidity": None,
            "temperature": None,
            "CO2": None,
            "refreshable_token": "ID_OFF"
        })
        continue

    # SENSOR MODULE OFF
    if sm == sensor_off_map[mc]:
        rows.append({
            "timestamp": current_time.strftime("%Y-%m-%d %H:%M:%S"),
            "main_controller_id": mc,
            "sensor_module_id": "ID_OFF",
            "humidity": None,
            "temperature": None,
            "CO2": None,
            "refreshable_token": controller_tokens[mc]["token"]
        })
        continue

    profile = controller_profiles[mc]

    humidity = round(random.uniform(*profile["humidity"]), 2)
    temperature = round(random.uniform(*profile["temperature"]), 2)
    co2 = round(random.uniform(*profile["co2"]), 2)

    # Token logic
    token_info = controller_tokens[mc]
    token_info["count"] += 1

    if token_info["count"] % 10 == 0:
        token = random_token(True)
        token_info["token"] = random_token(False)
    else:
        token = token_info["token"]

    rows.append({
        "timestamp": current_time.strftime("%Y-%m-%d %H:%M:%S"),
        "main_controller_id": mc,
        "sensor_module_id": sm,
        "humidity": humidity,
        "temperature": temperature,
        "CO2": co2,
        "refreshable_token": token
    })

df = pd.DataFrame(rows)

output_path = "iot_sensor_stream_500_rows.csv"
df.to_csv(output_path, index=False)

print(df.head(15).to_string(index=False))
print(f"\nCSV saved to: {output_path}")
