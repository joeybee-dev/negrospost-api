<template>
  <div class="home-page">
    <!-- HERO -->
    <section class="hero-section text-white d-flex align-items-center">
      <div class="container text-center">
        <h1 class="display-4 fw-bold mb-3 text-white">Welcome to Makati Posts</h1>
        <p class="lead mb-4">
          Freedom Spot: Where Every Voice Finds Space.
        </p>

        <div class="express-btn-wrap">
          <router-link to="/create-post" class="btn btn-warning btn-lg fw-semibold px-4 py-3 express-btn">
            Express Your View
          </router-link>
        </div>
      </div>
    </section>

    <!-- ABOUT MAKATI -->
    <section class="py-5 bg-light">
      <div class="container">
        <div class="row align-items-center g-4">
          <div class="col-lg-6">
            <h2 class="fw-bold mb-3">Freedom Spot</h2>
            <p class="text-muted">
              Freedom Spot is a place where anyone is welcome to share their views and express their thoughts openly. It encourages freedom of expression, respectful discussion, and the exchange of different ideas. In this space, every voice has the opportunity to be heard.
            </p>
            <p class="text-muted mb-0">
              The Makati Posts connects people with the best places and businesses around the city,
              making local discovery easier and more exciting.
            </p>
          </div>

          <div class="col-lg-6">
            <img
              src="/makati-city.jpg"
              alt="Makati City"
              class="img-fluid rounded shadow"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- FEATURED BUSINESSES -->
    <section class="py-5">
      <div class="container">
        <div class="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
          <div>
            <h2 class="fw-bold mb-1">Sponsors</h2>
            <p class="text-muted mb-0">Explore some of the top spots in Makati City.</p>
          </div>
        </div>

        <div class="row g-4" v-if="featuredBusinesses.length">
          <div
            class="col-12 col-md-6 col-lg-3"
            v-for="business in featuredBusinesses"
            :key="business.id"
          >
            <div class="card h-100 shadow-sm border-0 business-card">
              <img
                :src="business.image"
                :alt="business.name"
                class="card-img-top business-image"
              />
              <div class="card-body d-flex flex-column">
                <span class="badge bg-warning text-dark mb-2 align-self-start">
                  {{ business.category }}
                </span>
                <h5 class="card-title fw-bold">{{ business.name }}</h5>
                <p class="text-muted small mb-2">{{ business.location }}</p>
                <p class="card-text text-muted flex-grow-1">
                  {{ business.description }}
                </p>
                <button class="btn btn-dark mt-3">View Business</button>
              </div>
            </div>
          </div>
        </div>

        <div v-else class="text-center py-5">
          <h5 class="fw-bold">No businesses found.</h5>
          <p class="text-muted mb-0">Please check back later.</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from "vue";

const featuredBusinesses = ref([
  {
    id: 1,
    name: "Makati Coffee House",
    category: "Cafe",
    location: "Poblacion, Makati",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
    description: "A cozy cafe serving premium local coffee and pastries in the heart of Makati."
  },
  {
    id: 2,
    name: "Green Leaf Dining",
    category: "Restaurant",
    location: "Ayala Avenue, Makati",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
    description: "A modern dining spot offering Filipino and international dishes."
  },
  {
    id: 3,
    name: "Makati Fitness Hub",
    category: "Gym",
    location: "Legazpi Village, Makati",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=80",
    description: "Your go-to wellness space for strength training, cardio, and group classes."
  },
  {
    id: 4,
    name: "Urban Style Studio",
    category: "Salon",
    location: "Salcedo Village, Makati",
    image: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=800&q=80",
    description: "A stylish salon and grooming studio for modern professionals."
  }
]);
</script>

<style scoped>
.hero-section {
  min-height: 70vh;
  background: linear-gradient(rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.45)),
    url("https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1600&q=80")
      center/cover no-repeat;
}

.express-btn-wrap {
  margin-top: 1rem;
}

.express-btn {
  border-radius: 12px;
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.2);
}

.business-card {
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  border-radius: 14px;
  overflow: hidden;
}

.business-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
}

.business-image {
  height: 220px;
  object-fit: cover;
}

.card-title {
  min-height: 48px;
}
</style>