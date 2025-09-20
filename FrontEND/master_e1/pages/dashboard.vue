<template>
  <v-app>
    <v-main class="dashboard-neon">
      <v-container>
        <!-- Header -->
        <header class="header d-flex align-center justify-space-between">
          <h1 class="title-neon">⚡ Smart Power Control</h1>
          <v-btn icon class="btn-back" @click="$router.push('/showData')">
            <v-icon size="28">mdi-arrow-left-bold-circle</v-icon>
          </v-btn>
        </header>

        <!-- Power Status -->
        <section class="status-wrapper d-flex flex-column align-center my-12">
          <div class="status-circle" :class="{ on: power==='1' }">
            <v-icon class="status-icon" size="100">
              {{ power==='1' ? 'mdi-flash' : 'mdi-flash-outline' }}
            </v-icon>
          </div>
          <p class="status-text mt-6">
            {{ power==='1' ? '⚡ ระบบเปิดอยู่' : '💤 ระบบปิดอยู่' }}
          </p>
        </section>

        <!-- Switch Control -->
        <section class="switch-control d-flex justify-center">
          <v-switch
            v-model="powerSwitch"
            inset
            color="yellow accent-4"
            class="switch-large"
            @change="togglePower"
          >
            <template #label>
              <span :class="power==='1' ? 'text-on' : 'text-off'">
                {{ power==='1' ? 'เปิดไฟ' : 'ปิดไฟ' }}
              </span>
            </template>
          </v-switch>
        </section>

        <!-- Lightning Animation -->
        <div class="lightning-wrapper">
          <div class="lightning" v-for="n in 3" :key="n"></div>
        </div>
      </v-container>
    </v-main>
  </v-app>
</template>

<script>
import mqtt from "mqtt";

export default {
  data() {
    return {
      power: "0",
      powerSwitch: false,
      client: null,
      isConnected: false,
      POWER_TOPIC: "panupong1",
      POWER_RESP: "re_panupong1",
      MQTT_SERVER: "ws://broker.hivemq.com:8000/mqtt",
    };
  },
  mounted() {
    this.connectMQTT();
  },
  beforeUnmount() {
    if (this.client) this.client.end();
  },
  methods: {
    connectMQTT() {
      this.client = mqtt.connect(this.MQTT_SERVER);

      this.client.on("connect", () => {
        console.log("MQTT Connected");
        this.isConnected = true;
        this.client.subscribe(this.POWER_RESP);
      });

      this.client.on("message", (topic, msg) => {
        if (topic === this.POWER_RESP) {
          this.power = msg.toString();
          this.powerSwitch = this.power === "1";
        }
      });

      this.client.on("error", (err) => {
        console.error("MQTT Error:", err);
      });
    },

    togglePower() {
      const val = this.powerSwitch ? "1" : "0";
      if (this.client && this.client.connected) {
        this.client.publish(this.POWER_TOPIC, val, { qos: 1, retain: true });
        this.power = val;
      }
    },
  },
};
</script>

<style scoped>
.dashboard-neon {
  min-height: 100vh;
  background: linear-gradient(135deg, #0f0f1e, #1c1c3c);
  color: #e6f1ff; /* ตัวอักษรขาวอมฟ้าให้อ่านง่าย */
  font-family: 'Orbitron', sans-serif;
  position: relative;
  overflow: hidden;
  padding: 2rem;
}

/* Header */
.header {
  border-bottom: 2px solid rgba(255,255,255,0.1);
  padding-bottom: 1rem;
}
.title-neon {
  font-size: 2rem;
  font-weight: 900;
  background: linear-gradient(90deg, #00f7ff, #7b2ff7);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 0 15px rgba(0, 247, 255, 0.7), 0 0 25px rgba(123, 47, 247, 0.8);
}
.btn-back {
  color: #00f7ff;
  text-shadow: 0 0 5px #00f7ff, 0 0 10px #7b2ff7;
  transition: transform 0.3s, text-shadow 0.3s;
}
.btn-back:hover {
  transform: rotate(-15deg) scale(1.2);
  text-shadow: 0 0 20px #00f7ff, 0 0 30px #7b2ff7;
}

/* Status Section */
.status-wrapper { text-align: center; position: relative; }
.status-circle {
  width: 180px; height: 180px;
  border-radius: 50%;
  display: flex; justify-content: center; align-items: center;
  background: rgba(255,255,255,0.05);
  box-shadow: 0 0 20px rgba(0,247,255,0.2);
  transition: all 0.5s ease-in-out;
}
.status-circle.on {
  background: rgba(0,247,255,0.15);
  box-shadow: 0 0 60px #00f7ff, 0 0 120px #7b2ff7;
}
.status-icon { color: #e6f1ff; animation: glow 1.5s infinite alternate; }
.status-text {
  font-size: 1.4rem;
  margin-top: 1rem;
  font-weight: bold;
}
.status-text.on {
  color: #00f7ff;
  text-shadow: 0 0 8px #00f7ff, 0 0 15px #7b2ff7;
}
.status-text.off {
  color: #ff3333;
  text-shadow: 0 0 8px #ff3333, 0 0 15px #cc0000;
}

@keyframes glow {
  0% { text-shadow: 0 0 5px #00f7ff; }
  50% { text-shadow: 0 0 15px #7b2ff7; }
  100% { text-shadow: 0 0 30px #00f7ff; }
}

/* Switch */
.switch-control { margin-top: 2rem; }
.switch-large { transform: scale(1.4); }
.text-on { color: #00f7ff; font-weight: bold; }
.text-off { color: #ff3333; font-weight: bold; }

/* Lightning Animation */
.lightning-wrapper {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  pointer-events: none;
}
.lightning {
  position: absolute;
  width: 2px; height: 100px;
  background: linear-gradient(to bottom, #00f7ff, transparent);
  animation: lightning-flicker 2s infinite;
  opacity: 0;
}
.lightning:nth-child(1) { left: 15%; animation-delay: 0s; }
.lightning:nth-child(2) { left: 55%; animation-delay: 0.5s; }
.lightning:nth-child(3) { left: 85%; animation-delay: 1s; }

@keyframes lightning-flicker {
  0%, 80%, 100% { opacity: 0; transform: translateY(0); }
  85% { opacity: 1; transform: translateY(20px); }
  90% { opacity: 0.8; transform: translateY(40px); }
  95% { opacity: 0; transform: translateY(60px); }
}

</style>
