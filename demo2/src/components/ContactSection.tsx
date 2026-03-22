import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, Download, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const VCARD = `BEGIN:VCARD
VERSION:3.0
FN:Dasuri Abhilash Yadav
ORG:VVR Projects
TEL;TYPE=WORK:+919889887789
EMAIL:vvr.enterprises928@gmail.com
URL:https://vvrprojects.in
END:VCARD`;

const downloadVCard = () => {
  const blob = new Blob([VCARD], { type: "text/vcard" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "VVR_Projects.vcf";
  a.click();
  URL.revokeObjectURL(url);
};

const contactInfo = [
  { icon: Phone, label: "+91 98898 87789", href: "tel:+919889887789" },
  { icon: Mail, label: "vvr.enterprises928@gmail.com", href: "mailto:vvr.enterprises928@gmail.com" },
  { icon: MapPin, label: "Pashamylaram, Medak District, Telangana, India", href: "#" },
];

const ContactSection = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const phone = (form.elements.namedItem("phone") as HTMLInputElement).value;

    if (!/^[6-9]\d{9}$/.test(phone.replace(/[\s\-+91]/g, ""))) {
      toast({ title: "Invalid phone number", description: "Please enter a valid 10-digit Indian mobile number.", variant: "destructive" });
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({ title: "Message sent!", description: "We'll get back to you at vvr.enterprises928@gmail.com shortly." });
      form.reset();
    }, 800);
  };

  return (
    <section id="contact" className="py-20 section-alt overflow-hidden">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary mb-4">Contact Us</h2>
          <motion.div
            className="h-1 w-16 bg-accent mx-auto rounded-full mb-4"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          />
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Ready to discuss your project? Reach out for a free consultation and quote.
          </p>
        </motion.div>
        <div className="grid md:grid-cols-2 gap-10">
          <motion.form
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            {[
              { name: "name", placeholder: "Your Name", type: "text", required: true },
              { name: "email", placeholder: "Your Email", type: "email", required: true },
              { name: "phone", placeholder: "Phone Number", type: "text", required: true },
              { name: "company", placeholder: "Company (optional)", type: "text", required: false },
            ].map((field, i) => (
              <motion.div
                key={field.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.1 + i * 0.08 }}
              >
                <Input
                  name={field.name}
                  type={field.type}
                  placeholder={field.placeholder}
                  required={field.required}
                  maxLength={field.type === "email" ? 200 : 100}
                  className="transition-all duration-300 focus:shadow-md focus:shadow-accent/10"
                />
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.42 }}
            >
              <Textarea name="message" placeholder="Tell us about your project..." rows={4} required maxLength={2000} className="transition-all duration-300 focus:shadow-md focus:shadow-accent/10" />
            </motion.div>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button variant="accent" className="w-full group" disabled={loading}>
                {loading ? "Sending..." : (
                  <>
                    Send Message
                    <Send size={16} className="ml-1 group-hover:translate-x-1 transition-transform duration-300" />
                  </>
                )}
              </Button>
            </motion.div>
          </motion.form>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="space-y-6"
          >
            <div className="space-y-4">
              {contactInfo.map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <item.icon className="text-accent shrink-0" size={18} />
                  {item.label}
                </motion.a>
              ))}
            </div>
            <div className="rounded-lg overflow-hidden border border-border h-48 bg-muted flex items-center justify-center">
              <p className="text-muted-foreground text-sm text-center px-4">
                Google Maps Embed Placeholder<br />
                <span className="text-xs">Pashamylaram, Medak District, Telangana</span>
              </p>
            </div>
            <div className="flex gap-3">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button variant="outline" size="sm" onClick={downloadVCard}>
                  <Download size={16} /> Download vCard
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button variant="outline" size="sm" asChild>
                  <a href="#" onClick={(e) => { e.preventDefault(); toast({ title: "Coming Soon", description: "Company profile PDF will be available for download shortly." }); }}>
                    <Download size={16} /> Company Profile PDF
                  </a>
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
