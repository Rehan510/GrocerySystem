import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
    Image,
    Modal,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function ProfileScreen() {
  const initialUser = {
    name: "Rehan Shakeel",
    email: "rehan@example.com",
    job: "Software Developer",
    avatar: "https://i.pravatar.cc/150?img=3",
  };

  const [user, setUser] = useState(initialUser);
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [job, setJob] = useState(user.job);
  const [isModalVisible, setModalVisible] = useState(false);

  const handleSave = () => {
    setUser({ ...user, name, email, job });
    setIsEditing(false);
  };

  const renderField = (label: string, value: string, icon: string) => (
    <View style={styles.fieldWrapper}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <View style={styles.fieldBox}>
        <Ionicons name={icon} size={20} color="#e6850f" style={{ marginRight: 8 }} />
        <Text style={styles.fieldValue}>{value}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        {/* Profile Picture */}
        <TouchableOpacity onPress={() => setModalVisible(true)}>
          <View style={styles.avatarWrapper}>
            <Image source={{ uri: user.avatar }} style={styles.avatar} />
          </View>
        </TouchableOpacity>

        {isEditing ? (
          <>
            <TextInput
              value={name}
              onChangeText={setName}
              style={styles.input}
              placeholder="Full Name"
            />
            <TextInput
              value={email}
              onChangeText={setEmail}
              style={styles.input}
              placeholder="Email"
              keyboardType="email-address"
            />
            <TextInput
              value={job}
              onChangeText={setJob}
              style={styles.input}
              placeholder="Job Title"
            />
            <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
              <Text style={styles.saveBtnText}>Save</Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            {renderField("Name", user.name, "person")}
            {renderField("Email", user.email, "mail")}
            {renderField("Job", user.job, "briefcase")}

            <TouchableOpacity
              style={styles.editBtn}
              onPress={() => setIsEditing(true)}
            >
              <Text style={styles.editBtnText}>Edit</Text>
            </TouchableOpacity>
          </>
        )}
      </View>

      {/* Modal to view full-size profile pic */}
      <Modal visible={isModalVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <TouchableOpacity
            style={styles.modalOverlay}
            onPress={() => setModalVisible(false)}
          />
          <View style={styles.modalContent}>
            <Image source={{ uri: user.avatar }} style={styles.fullImage} />
            <TouchableOpacity
              style={styles.closeBtn}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.closeBtnText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  card: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 25,
    alignItems: "center",
    shadowColor: "#e6850f",
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 10 },
    shadowRadius: 20,
    elevation: 8,
  },
  avatarWrapper: {
    borderWidth: 3,
    borderColor: "#e6850f",
    borderRadius: 55,
    padding: 4,
    marginBottom: 20,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  fieldWrapper: {
    width: "100%",
    marginVertical: 8,
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#e6850f",
    marginBottom: 4,
  },
  fieldBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#e6850f",
    borderRadius: 12,
    padding: 15,
    shadowColor: "#e6850f",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  fieldValue: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  editBtn: {
    marginTop: 20,
    backgroundColor: "#e6850f",
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 12,
  },
  editBtnText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  saveBtn: {
    backgroundColor: "#e6850f",
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 12,
  },
  saveBtnText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    position: "absolute",
    alignItems: "center",
  },
  fullImage: {
    width: 300,
    height: 300,
    borderRadius: 12,
  },
  closeBtn: {
    marginTop: 20,
    backgroundColor: "#e6850f",
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  closeBtnText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
