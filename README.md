# API Integration Overview

This app separates API logic into **3 clear layers** to keep code clean and easy to maintain.

## Data Flow: 

```
Component → Hook → Service → API
```

## Layers

### 1️⃣ Service (`services/restaurant.js`)

* Talks to the API
* Handles `fetch`, headers, errors, JSON
* Easy to update if API logic changes

### 2️⃣ Hook (`hooks/useRestaurantApi.js`)

* Manages `data`, `loading`, `error`
* Calls the service
* Reusable across components

### 3️⃣ Component (`RestaurantList.jsx`)

* Uses the hook
* Shows loading, error, or data
* UI only (no API logic)

## Why This Pattern?

* ✅ Clean & readable
* ✅ Reusable
* ✅ Easy to scale
* ✅ Easy to maintain

**In short:**
**Service = API logic → Hook = state → Component = UI**
