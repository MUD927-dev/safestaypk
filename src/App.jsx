import React, { useState, useEffect } from 'react';
import { Shield, Search, Users, Bell, CheckCircle, MapPin, Star, Phone, Mail, AlertCircle, Home, UserCheck, Building2, Menu, X, ChevronRight } from 'lucide-react';

const SafeStayPK = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedHostel, setSelectedHostel] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('all');

  // Sample hostel data
  const hostels = [
    {
      id: 1,
      name: "Pearl Residency",
      location: "Gulberg III, Lahore",
      city: "lahore",
      rent: 15000,
      rating: 4.8,
      facilities: ["WiFi", "Meals", "AC", "Laundry"],
      verified: true,
      image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=400&h=300&fit=crop"
    },
    {
      id: 2,
      name: "Student Haven",
      location: "F-7, Islamabad",
      city: "islamabad",
      rent: 18000,
      rating: 4.9,
      facilities: ["WiFi", "Gym", "AC", "Security"],
      verified: true,
      image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop"
    },
    {
      id: 3,
      name: "Royal Hostel",
      location: "DHA Phase 5, Karachi",
      city: "karachi",
      rent: 20000,
      rating: 4.7,
      facilities: ["WiFi", "Meals", "AC", "Laundry", "Parking"],
      verified: true,
      image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=300&fit=crop"
    },
    {
      id: 4,
      name: "Green Valley Residence",
      location: "Johar Town, Lahore",
      city: "lahore",
      rent: 12000,
      rating: 4.6,
      facilities: ["WiFi", "Meals", "Security"],
      verified: true,
      image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop"
    }
  ];

  const filteredHostels = hostels.filter(hostel => {
    const matchesCity = selectedCity === 'all' || hostel.city === selectedCity;
    const matchesSearch = hostel.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         hostel.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCity && matchesSearch;
  });

  // Navigation Component
  const Navigation = () => (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setCurrentPage('home')}>
            <Shield className="w-8 h-8 text-blue-600" />
            <span className="text-2xl font-bold text-blue-600">SafeStayPK</span>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            <button onClick={() => setCurrentPage('home')} className="text-gray-700 hover:text-blue-600 transition">Home</button>
            <button onClick={() => setCurrentPage('hostels')} className="text-gray-700 hover:text-blue-600 transition">Find Hostels</button>
            <button onClick={() => setCurrentPage('about')} className="text-gray-700 hover:text-blue-600 transition">About</button>
            <button onClick={() => setCurrentPage('contact')} className="text-gray-700 hover:text-blue-600 transition">Contact</button>
          </div>

          <div className="hidden md:flex space-x-4">
            <button className="px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition">Login</button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">Register</button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-2">
            <button onClick={() => { setCurrentPage('home'); setMobileMenuOpen(false); }} className="block w-full text-left px-4 py-2 hover:bg-blue-50">Home</button>
            <button onClick={() => { setCurrentPage('hostels'); setMobileMenuOpen(false); }} className="block w-full text-left px-4 py-2 hover:bg-blue-50">Find Hostels</button>
            <button onClick={() => { setCurrentPage('about'); setMobileMenuOpen(false); }} className="block w-full text-left px-4 py-2 hover:bg-blue-50">About</button>
            <button onClick={() => { setCurrentPage('contact'); setMobileMenuOpen(false); }} className="block w-full text-left px-4 py-2 hover:bg-blue-50">Contact</button>
            <div className="flex flex-col space-y-2 px-4 pt-2">
              <button className="px-4 py-2 text-blue-600 border border-blue-600 rounded-lg">Login</button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg">Register</button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );

  // Home Page
  const HomePage = () => (
    <div>
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6 animate-fade-in">Find Your Safe & Verified Hostel</h1>
            <p className="text-xl mb-8 text-blue-100">Trusted accommodation for students across Pakistan</p>
            <button 
              onClick={() => setCurrentPage('hostels')}
              className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-50 transition transform hover:scale-105"
            >
              Explore Hostels <ChevronRight className="inline w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Why Choose SafeStayPK?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-2">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Verified Hostels</h3>
            <p className="text-gray-600">Every hostel is verified by our admin team for your safety</p>
          </div>

          <div className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-2">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <UserCheck className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Guardian Approval</h3>
            <p className="text-gray-600">Parents can review and approve bookings for added security</p>
          </div>

          <div className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-2">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Bell className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-3 text-gray-800">SOS Emergency Alert</h3>
            <p className="text-gray-600">Instant alerts to guardians and admins in emergencies</p>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-blue-100">Verified Hostels</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">5000+</div>
              <div className="text-blue-100">Happy Students</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">15+</div>
              <div className="text-blue-100">Cities Covered</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">4.8★</div>
              <div className="text-blue-100">Average Rating</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Hostels Page
  const HostelsPage = () => (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold mb-8 text-gray-800">Find Your Perfect Hostel</h1>
        
        {/* Search and Filter */}
        <div className="bg-white p-6 rounded-xl shadow-md mb-8">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by name or location..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Cities</option>
              <option value="lahore">Lahore</option>
              <option value="islamabad">Islamabad</option>
              <option value="karachi">Karachi</option>
            </select>
          </div>
        </div>

        {/* Hostel Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredHostels.map(hostel => (
            <div key={hostel.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition transform hover:-translate-y-1">
              <div className="relative">
                <img src={hostel.image} alt={hostel.name} className="w-full h-48 object-cover" />
                {hostel.verified && (
                  <div className="absolute top-3 right-3 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center">
                    <CheckCircle className="w-4 h-4 mr-1" /> Verified
                  </div>
                )}
              </div>
              <div className="p-5">
                <h3 className="text-xl font-bold mb-2 text-gray-800">{hostel.name}</h3>
                <div className="flex items-center text-gray-600 mb-2">
                  <MapPin className="w-4 h-4 mr-1" />
                  <span className="text-sm">{hostel.location}</span>
                </div>
                <div className="flex items-center mb-3">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span className="ml-1 text-sm font-semibold">{hostel.rating}</span>
                </div>
                <div className="flex flex-wrap gap-2 mb-3">
                  {hostel.facilities.map((facility, idx) => (
                    <span key={idx} className="px-2 py-1 bg-blue-50 text-blue-600 text-xs rounded-full">
                      {facility}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-3 border-t">
                  <div>
                    <span className="text-2xl font-bold text-blue-600">Rs {hostel.rent.toLocaleString()}</span>
                    <span className="text-gray-500 text-sm">/month</span>
                  </div>
                  <button
                    onClick={() => setSelectedHostel(hostel)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hostel Detail Modal */}
      {selectedHostel && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative">
              <img src={selectedHostel.image} alt={selectedHostel.name} className="w-full h-64 object-cover" />
              <button
                onClick={() => setSelectedHostel(null)}
                className="absolute top-4 right-4 bg-white rounded-full p-2 hover:bg-gray-100"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-3xl font-bold text-gray-800 mb-2">{selectedHostel.name}</h2>
                  <div className="flex items-center text-gray-600">
                    <MapPin className="w-5 h-5 mr-2" />
                    <span>{selectedHostel.location}</span>
                  </div>
                </div>
                {selectedHostel.verified && (
                  <div className="bg-green-500 text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2" /> Verified
                  </div>
                )}
              </div>

              <div className="mb-4">
                <div className="flex items-center mb-2">
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  <span className="ml-2 text-lg font-semibold">{selectedHostel.rating} Rating</span>
                </div>
              </div>

              <div className="mb-4">
                <h3 className="font-semibold text-lg mb-2">Facilities</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedHostel.facilities.map((facility, idx) => (
                    <span key={idx} className="px-3 py-2 bg-blue-50 text-blue-600 rounded-lg">
                      {facility}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border-t pt-4">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-3xl font-bold text-blue-600">Rs {selectedHostel.rent.toLocaleString()}</span>
                    <span className="text-gray-500">/month</span>
                  </div>
                </div>
                <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-semibold">
                  Send Booking Request
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  // About Page
  const AboutPage = () => (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold mb-8 text-gray-800">About SafeStayPK</h1>
        
        <div className="bg-white rounded-xl shadow-md p-8 mb-8">
          <p className="text-lg text-gray-700 mb-4">
            SafeStayPK is Pakistan's premier verified hostel management and safety platform designed specifically for students and their guardians. We understand the challenges students face when moving to new cities for education, and we're here to make the process safer and more transparent.
          </p>
          <p className="text-lg text-gray-700 mb-4">
            Every hostel on our platform undergoes rigorous verification by our admin team. We ensure that students have access to safe, reliable, and quality accommodation options across major cities in Pakistan.
          </p>
        </div>

        <h2 className="text-3xl font-bold mb-6 text-gray-800">Our Features</h2>
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6">
            <Shield className="w-12 h-12 text-blue-600 mb-4" />
            <h3 className="text-xl font-bold mb-2">Verified Hostels Only</h3>
            <p className="text-gray-700">Every hostel is thoroughly verified before appearing on our platform</p>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6">
            <UserCheck className="w-12 h-12 text-blue-600 mb-4" />
            <h3 className="text-xl font-bold mb-2">Guardian Approval</h3>
            <p className="text-gray-700">Parents can review and approve bookings for added security</p>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6">
            <Bell className="w-12 h-12 text-blue-600 mb-4" />
            <h3 className="text-xl font-bold mb-2">SOS Emergency Alerts</h3>
            <p className="text-gray-700">Instant notifications to guardians and admins in emergencies</p>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6">
            <AlertCircle className="w-12 h-12 text-blue-600 mb-4" />
            <h3 className="text-xl font-bold mb-2">Complaint Management</h3>
            <p className="text-gray-700">Easy-to-use system for reporting and resolving issues</p>
          </div>
        </div>
      </div>
    </div>
  );

  // Contact Page
  const ContactPage = () => (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold mb-8 text-gray-800">Contact Us</h1>
        
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-xl shadow-md p-8">
            <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>
            <div className="space-y-4">
              <div className="flex items-start">
                <Phone className="w-6 h-6 text-blue-600 mr-3 mt-1" />
                <div>
                  <div className="font-semibold">Phone</div>
                  <div className="text-gray-600">+92 300 1234567</div>
                </div>
              </div>
              <div className="flex items-start">
                <Mail className="w-6 h-6 text-blue-600 mr-3 mt-1" />
                <div>
                  <div className="font-semibold">Email</div>
                  <div className="text-gray-600">info@safestaypk.com</div>
                </div>
              </div>
              <div className="flex items-start">
                <MapPin className="w-6 h-6 text-blue-600 mr-3 mt-1" />
                <div>
                  <div className="font-semibold">Address</div>
                  <div className="text-gray-600">Punjab University, Lahore, Pakistan</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-8">
            <h2 className="text-2xl font-bold mb-6">Send a Message</h2>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <textarea
                rows="4"
                placeholder="Your Message"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              ></textarea>
              <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-semibold">
                Send Message
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Footer Component
  const Footer = () => (
    <footer className="bg-gray-800 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Shield className="w-8 h-8" />
              <span className="text-xl font-bold">SafeStayPK</span>
            </div>
            <p className="text-gray-400">Making student accommodation safe and verified across Pakistan</p>
          </div>
          <div>
            <h3 className="font-bold mb-4">Quick Links</h3>
            <div className="space-y-2">
              <div className="text-gray-400 hover:text-white cursor-pointer">Home</div>
              <div className="text-gray-400 hover:text-white cursor-pointer">Find Hostels</div>
              <div className="text-gray-400 hover:text-white cursor-pointer">About Us</div>
              <div className="text-gray-400 hover:text-white cursor-pointer">Contact</div>
            </div>
          </div>
          <div>
            <h3 className="font-bold mb-4">For Users</h3>
            <div className="space-y-2">
              <div className="text-gray-400 hover:text-white cursor-pointer">Student Login</div>
              <div className="text-gray-400 hover:text-white cursor-pointer">Guardian Login</div>
              <div className="text-gray-400 hover:text-white cursor-pointer">Owner Login</div>
              <div className="text-gray-400 hover:text-white cursor-pointer">Admin Panel</div>
            </div>
          </div>
          <div>
            <h3 className="font-bold mb-4">Contact Info</h3>
            <div className="space-y-2 text-gray-400">
              <div>+92 300 1234567</div>
              <div>info@safestaypk.com</div>
              <div>Punjab University, Lahore</div>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
          <p>&copy; 2025 SafeStayPK. All rights reserved. | Developed by Muhammad Shah, Minahil Shakeel, Maniha Hameed</p>
        </div>
      </div>
    </footer>
  );

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      {currentPage === 'home' && <HomePage />}
      {currentPage === 'hostels' && <HostelsPage />}
      {currentPage === 'about' && <AboutPage />}
      {currentPage === 'contact' && <ContactPage />}
      <Footer />
    </div>
  );
};

export default SafeStayPK;