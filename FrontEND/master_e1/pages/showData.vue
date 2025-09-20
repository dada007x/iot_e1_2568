<template>
  <v-app>
    <v-main class="bg-elegant">
      <v-container class="pa-6">

        <!-- Header Toolbar -->
        <v-sheet rounded elevation="4" class="mb-6 header-sheet">
          <v-toolbar flat>
            <v-toolbar-title class="title-elegant">
              <v-icon left color="blue-grey lighten-4">mdi-account-group</v-icon>
              ระบบจัดการสมาชิก
            </v-toolbar-title>

            <v-spacer></v-spacer>

            <v-btn color="primary" variant="elevated" class="me-2" @click="goDashboard">
              <v-icon left>mdi-view-dashboard</v-icon>
              Dashboard
            </v-btn>

            <v-btn color="error" variant="elevated" class="me-2" @click="logout">
              <v-icon left>mdi-logout</v-icon>
              Logout
            </v-btn>

            <v-btn color="success" variant="elevated" prepend-icon="mdi-plus" rounded @click="add">
              เพิ่มสมาชิก
            </v-btn>
          </v-toolbar>
        </v-sheet>

        <!-- Data Table -->
        <v-card elevation="6" class="table-card">
          <v-data-table
            :headers="headers"
            :items="books"
            :hide-default-footer="books.length < 11"
            class="elegant-table"
          >
            <!-- Actions -->
            <template v-slot:item.actions="{ item }">
              <div class="d-flex gap-2 justify-end">
                <v-btn icon variant="text" @click="edit(item.id)">
                  <v-icon color="primary">mdi-pencil</v-icon>
                </v-btn>
                <v-btn icon variant="text" @click="remove(item.id)">
                  <v-icon color="error">mdi-delete</v-icon>
                </v-btn>
              </div>
            </template>

            <!-- No data -->
            <template v-slot:no-data>
              <v-btn color="primary" rounded @click="reset">
                โหลดข้อมูลใหม่
              </v-btn>
            </template>
          </v-data-table>
        </v-card>

        <!-- Dialog Add/Edit -->
        <v-dialog v-model="dialog" max-width="500px">
          <v-card>
            <v-card-title class="dialog-title">
              {{ isEditing ? "แก้ไขสมาชิก" : "เพิ่มสมาชิกใหม่" }}
            </v-card-title>

            <v-card-text>
              <v-row dense>
                <v-col cols="12">
                  <v-text-field v-model="record.email" label="E-mail" outlined dense></v-text-field>
                </v-col>
                <v-col cols="12">
                  <v-text-field v-model="record.password" label="Password" type="password" outlined dense></v-text-field>
                </v-col>
                <v-col cols="12">
                  <v-select v-model="record.status" :items="['1','0']" label="Status" outlined dense></v-select>
                </v-col>
                <v-col cols="12">
                  <v-text-field v-model="record.dep" label="Department" outlined dense></v-text-field>
                </v-col>
              </v-row>
            </v-card-text>

            <v-divider></v-divider>

            <v-card-actions>
              <v-btn text @click="dialog=false">ยกเลิก</v-btn>
              <v-spacer></v-spacer>
              <v-btn color="success" variant="elevated" @click="save">บันทึก</v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>

      </v-container>
    </v-main>
  </v-app>
</template>

<script>
import axios from "axios";

export default {
  data() {
    return {
      books: [],
      dialog: false,
      isEditing: false,
      record: { email: "", password: "", status: "1", dep: "" },
      headers: [
        { title: "ID", key: "id" },
        { title: "E-mail", key: "email" },
        { title: "Password", key: "password" },
        { title: "Status", key: "status" },
        { title: "Department", key: "dep" },
        { title: "Actions", key: "actions" },
      ],
    };
  },
  async mounted() {
    const token = localStorage.getItem("token");
    if (!token) this.$router.push("/login");
    await this.loadData();
  },
  methods: {
    async loadData() {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get("http://localhost:7000/", {
          headers: { Authorization: `Bearer ${token}` },
        });
        this.books = response.data;
      } catch (error) {
        console.error("Error loading data:", error);
      }
    },
    goDashboard() { this.$router.push("/dashboard"); },
    logout() { localStorage.removeItem("token"); this.$router.push("/login"); },
    add() { this.isEditing = false; this.record = { email: "", password: "", status: "1", dep: "" }; this.dialog = true; },
    edit(id) { this.isEditing = true; const found = this.books.find(b => b.id===id); this.record={...found}; this.dialog=true; },
    async remove(id) { if(!confirm("คุณแน่ใจว่าต้องการลบ?")) return; try { await axios.delete(`http://localhost:7000/delete-user/${id}`); await this.loadData(); } catch(e){console.error(e);} },
    async save() { try { if(this.isEditing) { await axios.post(`http://localhost:7000/edit-user/${this.record.id}`, this.record, { headers: {"Content-Type":"application/json"} }); } else { await axios.post("http://localhost:7000/insert", this.record, { headers: {"Content-Type":"application/json"} }); } this.dialog=false; await this.loadData(); } catch(e){console.error(e);} },
    reset() { this.dialog=false; this.loadData(); },
  },
};
</script>

<style scoped>
/* พื้นหลังแบบเรียบหรู */
.bg-elegant {
  background: linear-gradient(135deg, #1c1c1c, #2c3e50);
  min-height: 100vh;
}

/* Header */
.header-sheet {
  background: #2c3e50;
  color: white;
}
.title-elegant {
  font-weight: 600;
  font-size: 1.3rem;
  color: #ecf0f1;
}

/* Table */
.table-card {
  border-radius: 12px;
  overflow: hidden;
}
.elegant-table {
  background: #ffffff;
  font-size: 0.95rem;
}

/* Dialog Title */
.dialog-title {
  font-weight: bold;
  font-size: 1.1rem;
  background: #2c3e50;
  color: #ecf0f1;
  padding: 12px;
}

/* ปุ่ม Action */
.v-btn {
  text-transform: none;
  font-weight: 500;
}
.title-elegant {
  font-weight: 600;
  font-size: 1.3rem;
  color: #5dade2; /* ฟ้าอ่อน */
  text-shadow: 0 0 4px rgba(0,0,0,0.5);
}

</style>
