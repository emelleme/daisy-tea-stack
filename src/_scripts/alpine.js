import Alpine from 'alpinejs'

window.Alpine = Alpine

// Start Alpine when the page is ready.
window.addEventListener('DOMContentLoaded', () => {
  Alpine.start()
});

// Basic Store Example in Alpine.
window.addEventListener('alpine:initializing', () => {
  Alpine.store('nav', {
    isOpen: false,
    close() { return this.isOpen = false },
    open() { return this.isOpen = true },
    toggle() { return this.isOpen = !this.isOpen }
  })
});

window.addEventListener('alpine:initializing', () => {
  Alpine.data('uploadComponent', () => ({
    file: null,
    uploading: false,
    result: null,
    uploadFile() {
      if (!this.file) {
        return;
      }
      this.uploading = true;
      const formData = new FormData();
      formData.append('file', this.file);
      fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })
      .then(response => response.json())
      .then(result => {
        this.result = result;
      })
      .catch(error => {
        this.result = {
          success: false,
          message: 'An error occurred while uploading the file.',
          data: error,
        };
      })
      .finally(() => {
        this.uploading = false;
      });
    },
    reset() {
      this.file = null;
      this.result = null;
    }
  }))
});

window.addEventListener('alpine:initializing', () => {
  Alpine.data('dashboardComponent', () => ({
    stats: null,
    uploads: [],
    loading: true,
    init() {
      this.loadStats();
      this.loadUploads();
    },
    async loadStats() {
      try {
        const response = await fetch('/api/stats/dashboard');
        const result = await response.json();
        if (result.success) {
          this.stats = result.data;
        }
      } catch (error) {
        console.error('Failed to load stats:', error);
      } finally {
        this.loading = false;
      }
    },
    async loadUploads() {
      try {
        const response = await fetch('/api/upload/list');
        const result = await response.json();
        if (result.success) {
          this.uploads = result.data.slice(0, 5); // Top 5 recent
        }
      } catch (error) {
        console.error('Failed to load uploads:', error);
      }
    },
    viewUploadDetails(ingestId) {
      // Navigate to upload details page (for now, just log)
      console.log('View upload details for:', ingestId);
      // TODO: Implement modal or navigate to details
    }
  }))
});

window.addEventListener('alpine:initializing', () => {
  Alpine.data('dataReviewComponent', () => ({
    activeTab: 'clients',
    clients: [],
    locations: [],
    products: [],
    sales: [],
    selectedClient: '',
    productSearch: '',
    selectedCategory: '',
    productCategories: [],
    selectedLocation: '',
    init() {
      this.loadClients();
      this.loadLocations();
      this.loadProducts();
      this.loadProductCategories();
    },
    setTab(tab) {
      this.activeTab = tab;
      if (tab === 'locations') this.loadLocations();
      if (tab === 'products') this.loadProducts();
      if (tab === 'sales') this.loadSales();
    },
    async loadClients() {
      try {
        const response = await fetch('/api/data/clients');
        const result = await response.json();
        if (result.success) {
          this.clients = result.data;
        }
      } catch (error) {
        console.error('Failed to load clients:', error);
      }
    },
    async loadLocations() {
      try {
        const url = this.selectedClient
          ? `/api/data/clients/${this.selectedClient}/locations`
          : '/api/data/locations';
        const response = await fetch(url);
        const result = await response.json();
        if (result.success) {
          this.locations = result.data;
        }
      } catch (error) {
        console.error('Failed to load locations:', error);
      }
    },
    async loadProducts() {
      try {
        const params = new URLSearchParams();
        if (this.productSearch) params.append('search', this.productSearch);
        if (this.selectedCategory) params.append('category', this.selectedCategory);
        const url = `/api/data/products${params.toString() ? '?' + params.toString() : ''}`;
        const response = await fetch(url);
        const result = await response.json();
        if (result.success) {
          this.products = result.data;
        }
      } catch (error) {
        console.error('Failed to load products:', error);
      }
    },
    async loadProductCategories() {
      try {
        const response = await fetch('/api/data/products?category=all');
        const result = await response.json();
        if (result.success) {
          this.productCategories = [...new Set(result.data.map(p => p.category).filter(c => c))];
        }
      } catch (error) {
        console.error('Failed to load product categories:', error);
      }
    },
    async loadSales() {
      try {
        const params = new URLSearchParams();
        if (this.selectedLocation) params.append('locationId', this.selectedLocation);
        params.append('limit', '50');
        const url = `/api/data/sales?${params.toString()}`;
        const response = await fetch(url);
        const result = await response.json();
        if (result.success) {
          this.sales = result.data;
        }
      } catch (error) {
        console.error('Failed to load sales:', error);
      }
    },
    viewClientLocations(clientId) {
      console.log('View locations for client:', clientId);
      // TODO: Show locations tab with filter
    },
    viewLocationSales(locationId) {
      console.log('View sales for location:', locationId);
      // TODO: Show sales tab with filter
    },
    viewSaleItems(saleId) {
      console.log('View items for sale:', saleId);
      // TODO: Implement modal for sale items
    }
  }))
});
