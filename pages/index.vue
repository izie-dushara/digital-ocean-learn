<template>
    <div class="signup">
        <h1>Create User</h1>
        <form @submit.prevent="register">
            <input v-model="username" placeholder="Username" />
            <input v-model="email" type="email" placeholder="Email" />
            <input v-model="password" type="password" placeholder="Password" />
            <button type="submit">Register</button>
        </form>

        <div v-if="newUser">
            <h2>✅ User Created:</h2>
            <pre>{{ newUser }}</pre>
        </div>
    </div>
</template>

<script setup>
import { ref } from "vue";

const username = ref("");
const email = ref("");
const password = ref("");
const newUser = ref(null);

async function register() {
    try {
        const res = await $fetch("/api/users", {
            method: "POST",
            body: {
                username: username.value,
                email: email.value,
                password: password.value,
            },
        });
        newUser.value = res;
    } catch (err) {
        alert("Error: " + err.statusMessage);
    }
}
</script>
