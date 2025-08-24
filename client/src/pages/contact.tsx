import { useState } from "react";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import AnnouncementBar from "@/components/layout/announcement-bar";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast({
      title: "Message Sent!",
      description: "Thank you for contacting us. We'll get back to you within 24 hours.",
    });
    
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    });
    setIsSubmitting(false);
  };

  const handleChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-background" data-testid="contact-page">
      <AnnouncementBar />
      <Header />
      
      {/* Hero Section */}
      <section className="py-16 bg-card-bg" data-testid="contact-hero">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-heading text-5xl mb-4">GET IN TOUCH</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Have questions about supplements, need nutrition advice, or want to visit our store? 
            We're here to help you reach your fitness goals.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h2 className="font-heading text-3xl mb-6">REACH OUT TO US</h2>
              <p className="text-gray-300 mb-8">
                Visit our store in Ahmedabad or get in touch through any of the methods below. 
                Our team of fitness and nutrition experts is ready to assist you.
              </p>
            </div>

            {/* Contact Methods */}
            <div className="space-y-6">
              <Card data-testid="store-location-card">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <MapPin className="h-6 w-6 text-electric-orange mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Store Location</h3>
                      <p className="text-gray-300 mb-2">
                        Shop 123, Vastrapur Main Road<br />
                        Near Big Bazaar, Vastrapur<br />
                        Ahmedabad, Gujarat 380015
                      </p>
                      <Button 
                        variant="link" 
                        className="text-electric-orange p-0 h-auto"
                        data-testid="get-directions-button"
                      >
                        Get Directions →
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card data-testid="phone-contact-card">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <Phone className="h-6 w-6 text-electric-orange mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Phone Support</h3>
                      <p className="text-gray-300 mb-2">
                        <a href="tel:+919876543210" className="hover:text-electric-orange transition-colors">
                          +91 98765 43210
                        </a>
                      </p>
                      <p className="text-sm text-gray-400">
                        Available 9 AM - 9 PM, Monday to Saturday
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card data-testid="email-contact-card">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <Mail className="h-6 w-6 text-electric-orange mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Email Support</h3>
                      <p className="text-gray-300 mb-2">
                        <a href="mailto:info@thenextlevelnutrition.com" className="hover:text-electric-orange transition-colors">
                          info@thenextlevelnutrition.com
                        </a>
                      </p>
                      <p className="text-sm text-gray-400">
                        We respond within 24 hours
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card data-testid="hours-card">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <Clock className="h-6 w-6 text-electric-orange mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Store Hours</h3>
                      <div className="text-gray-300 space-y-1">
                        <p>Monday - Saturday: 9:00 AM - 9:00 PM</p>
                        <p>Sunday: 10:00 AM - 8:00 PM</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Expert Consultation */}
            <Card className="bg-electric-orange/10 border-electric-orange/20" data-testid="expert-consultation-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5 text-electric-orange" />
                  Free Expert Consultation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 mb-4">
                  Get personalized nutrition and supplement advice from our certified experts. 
                  Book a free 15-minute consultation call.
                </p>
                <Button 
                  className="bg-electric-orange hover:bg-light-orange"
                  data-testid="book-consultation-button"
                >
                  Book Consultation
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div>
            <Card data-testid="contact-form-card">
              <CardHeader>
                <CardTitle className="font-heading text-2xl">SEND US A MESSAGE</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        className="bg-background border-border-gray"
                        data-testid="contact-name-input"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        className="bg-background border-border-gray"
                        data-testid="contact-email-input"
                      />
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        className="bg-background border-border-gray"
                        data-testid="contact-phone-input"
                      />
                    </div>
                    <div>
                      <Label htmlFor="subject">Subject *</Label>
                      <Input
                        id="subject"
                        type="text"
                        required
                        value={formData.subject}
                        onChange={(e) => handleChange('subject', e.target.value)}
                        className="bg-background border-border-gray"
                        placeholder="What can we help you with?"
                        data-testid="contact-subject-input"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      required
                      value={formData.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      className="bg-background border-border-gray"
                      rows={5}
                      placeholder="Tell us about your fitness goals, questions about supplements, or anything else..."
                      data-testid="contact-message-textarea"
                    />
                  </div>
                  
                  <Button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-electric-orange hover:bg-light-orange text-white font-bold py-3"
                    data-testid="send-message-button"
                  >
                    {isSubmitting ? 'SENDING...' : 'SEND MESSAGE'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-16" data-testid="store-map-section">
          <h2 className="font-heading text-3xl text-center mb-8">VISIT OUR STORE</h2>
          <Card>
            <CardContent className="p-6">
              <div className="bg-gray-600 h-96 rounded-lg flex items-center justify-center text-gray-400">
                <div className="text-center">
                  <MapPin className="mx-auto mb-4 h-12 w-12" />
                  <h3 className="text-xl font-semibold mb-2">Interactive Google Maps</h3>
                  <p className="mb-4">
                    Shop 123, Vastrapur Main Road<br />
                    Near Big Bazaar, Vastrapur<br />
                    Ahmedabad, Gujarat 380015
                  </p>
                  <Button 
                    className="bg-electric-orange hover:bg-light-orange"
                    data-testid="open-maps-button"
                  >
                    Open in Google Maps
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* FAQ Section */}
        <div className="mt-16" data-testid="contact-faq-section">
          <h2 className="font-heading text-3xl text-center mb-8">FREQUENTLY ASKED QUESTIONS</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card data-testid="faq-delivery">
              <CardHeader>
                <CardTitle className="text-lg">How fast is same-day delivery?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300">
                  Orders placed before 2 PM are delivered the same day within Ahmedabad. 
                  Orders after 2 PM are delivered the next day.
                </p>
              </CardContent>
            </Card>

            <Card data-testid="faq-authenticity">
              <CardHeader>
                <CardTitle className="text-lg">How do I verify product authenticity?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300">
                  Every product comes with a QR code that you can scan to verify authenticity 
                  and check lab results instantly.
                </p>
              </CardContent>
            </Card>

            <Card data-testid="faq-consultation">
              <CardHeader>
                <CardTitle className="text-lg">Do you provide nutrition consultation?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300">
                  Yes! Our certified nutritionists provide free consultations to help you 
                  choose the right supplements for your fitness goals.
                </p>
              </CardContent>
            </Card>

            <Card data-testid="faq-returns">
              <CardHeader>
                <CardTitle className="text-lg">What's your return policy?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300">
                  We offer a 30-day return policy for unopened products. 
                  Contact us if you're not satisfied with your purchase.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
