
import React, { useState } from 'react';
import {
  View, Text, Image, ScrollView, TouchableOpacity,
  TextInput, StyleSheet, Linking, Alert
} from 'react-native';

const PHONE = '919008204079';

const services = [
  { name: 'Gel Nail Extensions', price: '₹1,200' },
  { name: 'Acrylic Nails', price: '₹2,000' },
  { name: 'French Tips', price: '₹1,300' },
  { name: 'Gel Polish', price: '₹600' },
  { name: 'Nail Art & Design', price: 'Price depends on design' },
];

const designs = [
  {
    name: 'Pretty Pink Nails 🌸',
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=900'
  },
  {
    name: 'Elegant Nail Art ✨',
    image: 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=900'
  },
  {
    name: 'Beautiful Nail Designs 💖',
    image: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=900'
  },
];

export default function App() {
  const [page, setPage] = useState('Home');
  const [selected, setSelected] = useState('');
  const [customer, setCustomer] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  const book = () => {
    if (!customer.trim() || !selected || !date.trim() || !time.trim()) {
      Alert.alert('Almost there! 💗', 'Please fill in all booking details.');
      return;
    }

    const message =
      `Hello STYLE & SHINE! 💗\n` +
      `I would like to request an appointment.\n` +
      `Name: ${customer}\n` +
      `Service: ${selected}\n` +
      `Date: ${date}\n` +
      `Time: ${time}`;

    Linking.openURL(
      'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(message)
    );
  };

  const openWhatsApp = () => {
    Linking.openURL('https://wa.me/' + PHONE);
  };

  const tabs = ['Home', 'Services', 'Gallery', 'Reviews', 'About', 'Booking'];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>STYLE & SHINE</Text>
        <Text style={styles.tagline}>✨ YOUR NAILS, YOUR STYLE ✨</Text>
        <Text style={styles.headerHeart}>♡</Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.nav}
        contentContainerStyle={styles.navContent}
      >
        {tabs.map(item => (
          <TouchableOpacity
            key={item}
            onPress={() => setPage(item)}
            style={[styles.navButton, page === item && styles.active]}
          >
            <Text style={styles.navText}>{item}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView contentContainerStyle={styles.content}>
        {page === 'Home' && (
          <View style={styles.center}>
            <Text style={styles.heart}>💗</Text>
            <Text style={styles.heading}>Welcome, Beauty!</Text>
            <Text style={styles.description}>
              Welcome to STYLE & SHINE — your little place for beautiful
              nails, pretty designs and extra sparkle.
            </Text>

            <TouchableOpacity
              style={styles.button}
              onPress={() => setPage('Booking')}
            >
              <Text style={styles.buttonText}>BOOK YOUR APPOINTMENT</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={() => setPage('Gallery')}
            >
              <Text style={styles.secondaryText}>EXPLORE NAIL DESIGNS ✨</Text>
            </TouchableOpacity>

            <Text style={styles.info}>🕥 10:30 AM – 9:30 PM</Text>
            <Text style={styles.info}>
              📍 Opposite the nursery, near Royal Enfield showroom,
              Nelamangala
            </Text>
            <Text style={styles.info}>💌 WhatsApp: +91 9008204079</Text>
          </View>
        )}

        {page === 'Services' && (
          <View>
            <Text style={styles.heading}>Our Services 💅</Text>
            <Text style={styles.description}>
              A little beauty and sparkle for your nails!
            </Text>

            {services.map(service => (
              <TouchableOpacity
                key={service.name}
                style={styles.service}
                onPress={() => {
                  setSelected(service.name);
                  setPage('Booking');
                }}
              >
                <Text style={styles.serviceName}>{service.name}</Text>
                <Text style={styles.price}>{service.price}</Text>
                <Text style={styles.choose}>Tap to book →</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {page === 'Gallery' && (
          <View>
            <Text style={styles.heading}>Nail Art Gallery 💅</Text>
            <Text style={styles.description}>
              Find inspiration for your next beautiful nail look!
            </Text>

            {designs.map(design => (
              <View key={design.name} style={styles.galleryCard}>
                <Image
                  source={{ uri: design.image }}
                  style={styles.galleryImage}
                  resizeMode="cover"
                />
                <Text style={styles.galleryName}>{design.name}</Text>
              </View>
            ))}

            <TouchableOpacity
              style={styles.button}
              onPress={() => setPage('Booking')}
            >
              <Text style={styles.buttonText}>BOOK YOUR NAILS 💗</Text>
            </TouchableOpacity>
            <Text style={styles.note}>
              Gallery photos are design inspiration and may not be salon work.
            </Text>
          </View>
        )}

        {page === 'Reviews' && (
          <View style={styles.center}>
            <Text style={styles.heading}>Customer Love 💖</Text>
            <Text style={styles.heart}>🌷</Text>
            <Text style={styles.description}>
              Your happiness makes us shine!
            </Text>
            <View style={styles.reviewCard}>
              <Text style={styles.serviceName}>Your review matters ✨</Text>
              <Text style={styles.description}>
                Have you visited STYLE & SHINE? Share your experience with us
                on WhatsApp.
              </Text>
              <TouchableOpacity
                style={styles.button}
                onPress={openWhatsApp}
              >
                <Text style={styles.buttonText}>SHARE YOUR FEEDBACK</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.note}>
              Customer testimonials will appear here as real reviews are added.
            </Text>
          </View>
        )}

        {page === 'About' && (
          <View style={styles.center}>
            <Text style={styles.heading}>About STYLE & SHINE 🌸</Text>
            <Text style={styles.heart}>💅</Text>
            <Text style={styles.description}>
              Welcome to STYLE & SHINE, your destination for beautiful nails
              and creative nail designs. We look forward to making your nail
              experience special!
            </Text>

            <View style={styles.reviewCard}>
              <Text style={styles.serviceName}>Visit Our Salon</Text>
              <Text style={styles.info}>
                📍 Opposite the nursery, near Royal Enfield showroom,
                Nelamangala
              </Text>
              <Text style={styles.info}>🕥 10:30 AM – 9:30 PM</Text>
              <Text style={styles.info}>📞 +91 9008204079</Text>
            </View>

            <TouchableOpacity
              style={styles.button}
              onPress={openWhatsApp}
            >
              <Text style={styles.buttonText}>CONTACT US ON WHATSAPP</Text>
            </TouchableOpacity>
          </View>
        )}

        {page === 'Booking' && (
          <View>
            <Text style={styles.heading}>Book Your Visit 💕</Text>
            <Text style={styles.description}>
              Send us your appointment request!
            </Text>

            <Text style={styles.label}>Your name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your name"
              value={customer}
              onChangeText={setCustomer}
            />

            <Text style={styles.label}>Choose a service</Text>
            {services.map(service => (
              <TouchableOpacity
                key={service.name}
                style={[
                  styles.option,
                  selected === service.name && styles.selected
                ]}
                onPress={() => setSelected(service.name)}
              >
                <Text style={styles.optionText}>
                  {selected === service.name ? '💗 ' : '○ '}
                  {service.name} — {service.price}
                </Text>
              </TouchableOpacity>
            ))}

            <Text style={styles.label}>Preferred date</Text>
            <TextInput
              style={styles.input}
              placeholder="Example: 10 December 2026"
              value={date}
              onChangeText={setDate}
            />

            <Text style={styles.label}>Preferred time</Text>
            <TextInput
              style={styles.input}
              placeholder="Example: 4:00 PM"
              value={time}
              onChangeText={setTime}
            />

            <TouchableOpacity style={styles.button} onPress={book}>
              <Text style={styles.buttonText}>
                REQUEST BOOKING ON WHATSAPP
              </Text>
            </TouchableOpacity>

            <Text style={styles.note}>
              Your appointment is a request. The salon will confirm it
              manually on WhatsApp.
            </Text>
          </View>
        )}
      </ScrollView>

      <Text style={styles.footer}>Made with 💗 by STYLE & SHINE</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff5fa' },
  header: {
    backgroundColor: '#f5b6d0',
    paddingTop: 48,
    paddingBottom: 18,
    alignItems: 'center'
  },
  logo: {
    fontSize: 29,
    fontWeight: 'bold',
    color: '#7d2850',
    letterSpacing: 2
  },
  tagline: { color: '#7d2850', marginTop: 6, fontSize: 12 },
  headerHeart: { color: '#a52c63', fontSize: 25, marginTop: 3 },
  nav: { flexGrow: 0, backgroundColor: '#fff5fa' },
  navContent: { alignItems: 'center', paddingHorizontal: 7 },
  navButton: { paddingVertical: 12, paddingHorizontal: 13, borderRadius: 22 },
  active: { backgroundColor: '#f5b6d0' },
  navText: { color: '#7d2850', fontWeight: 'bold', fontSize: 13 },
  content: { padding: 20, paddingBottom: 35 },
  center: { alignItems: 'center', paddingTop: 25 },
  heart: { fontSize: 65, marginBottom: 10 },
  heading: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#9b3865',
    marginBottom: 16
  },
  description: {
    fontSize: 16,
    color: '#75475b',
    textAlign: 'center',
    lineHeight: 25,
    marginBottom: 12
  },
  button: {
    backgroundColor: '#d95c91',
    padding: 16,
    borderRadius: 25,
    marginTop: 18,
    alignItems: 'center',
    width: '100%'
  },
  buttonText: { color: 'white', fontWeight: 'bold', textAlign: 'center' },
  secondaryButton: {
    borderColor: '#d95c91',
    borderWidth: 1,
    padding: 14,
    borderRadius: 25,
    marginTop: 12,
    width: '100%',
    alignItems: 'center'
  },
  secondaryText: { color: '#9b3865', fontWeight: 'bold' },
  info: {
    color: '#75475b',
    textAlign: 'center',
    marginTop: 18,
    lineHeight: 23
  },
  service: {
    backgroundColor: 'white',
    padding: 17,
    borderRadius: 15,
    marginBottom: 13,
    borderWidth: 1,
    borderColor: '#f4c5d9'
  },
  serviceName: { color: '#873454', fontSize: 17, fontWeight: 'bold' },
  price: { color: '#d34d87', fontSize: 16, marginTop: 7 },
  choose: { color: '#9b7890', marginTop: 6 },
  galleryCard: {
    backgroundColor: 'white',
    padding: 10,
    borderRadius: 16,
    marginTop: 17,
    borderWidth: 1,
    borderColor: '#f4c5d9'
  },
  galleryImage: { width: '100%', height: 210, borderRadius: 12 },
  galleryName: {
    color: '#873454',
    fontWeight: 'bold',
    fontSize: 17,
    padding: 10
  },
  reviewCard: {
    backgroundColor: 'white',
    padding: 18,
    borderRadius: 16,
    marginTop: 18,
    width: '100%',
    borderWidth: 1,
    borderColor: '#f4c5d9'
  },
  label: {
    color: '#873454',
    fontWeight: 'bold',
    marginTop: 15,
    marginBottom: 7
  },
  input: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#edbfd2',
    padding: 13,
    borderRadius: 12,
    fontSize: 15
  },
  option: {
    backgroundColor: 'white',
    padding: 12,
    borderRadius: 10,
    marginBottom: 7,
    borderWidth: 1,
    borderColor: '#f1ccdc'
  },
  selected: { backgroundColor: '#fce0ec', borderColor: '#d95c91' },
  optionText: { color: '#873454' },
  note: {
    color: '#8d6578',
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 20
  },
  footer: { textAlign: 'center', color: '#b36c8b', padding: 12 }
});
