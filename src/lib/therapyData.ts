import kidsYogaDm from "@/assets/kids-yoga-dm.png";
import teenYogaDm from "@/assets/teen-yoga-dm.png";
import adultYogaDm from "@/assets/adult-yoga-dm.png";
import seniorYogaDm from "@/assets/senior-yoga-dm.png";

// Hero Images
import kidsYogaHero from "@/assets/kid-yoga-dm-hero.jpg";
import teenYogaHero from "@/assets/teen-yoga-dm-hero.jpg";
import adultYogaHero from "@/assets/adult-yoga-dm-hero.jpg";
import seniorYogaHero from "@/assets/senior-yoga-dm-hero.jpg";

export interface TherapyProgram {
  slug: string;
  title: string;
  age: string;
  image: string;
  heroImage: string;
  content: string;
  description: string;
}

export const therapyData: Record<string, TherapyProgram> = {
  "kids-yoga": {
    slug: "kids-yoga",
    title: "Kids Yoga",
    age: "3-12 years",
    image: kidsYogaDm,
    heroImage: kidsYogaHero,
    description: "Nurturing young minds and bodies through playful movement and mindfulness.",
    content: `
      <h2>Why Yoga for Kids?</h2>
      <p>In today's fast-paced world, children often face stress and pressure from school and extracurricular activities. Yoga provides a sanctuary where they can reconnect with themselves and build a strong foundation for lifelong wellness.</p>
      
      <h3>Benefits of Kids Yoga</h3>
      <ul>
        <li><strong>Physical Strength & Flexibility:</strong> Helps in the healthy development of growing bodies.</li>
        <li><strong>Focus & Concentration:</strong> Breathing exercises Calhoun the mind and improve attention spans.</li>
        <li><strong>Emotional Regulation:</strong> Teaches children how to manage their emotions through mindfulness.</li>
        <li><strong>Confidence:</strong> Mastering new poses builds self-esteem and a sense of achievement.</li>
      </ul>

      <blockquote>"Yoga is not just about the poses; it's about the person you become while doing them."</blockquote>

      <p>Our program is designed to be fun and engaging, using storytelling, games, and creative movement to make yoga accessible and enjoyable for children aged 3 to 12.</p>
    `,
  },
  "teen-wellness": {
    slug: "teen-wellness",
    title: "Teen Wellness",
    age: "13-19 years",
    image: teenYogaDm,
    heroImage: teenYogaHero,
    description: "Empowering teenagers to navigate the challenges of adolescence with balance and resilience.",
    content: `
      <h2>Navigating the Teen Years with Yoga</h2>
      <p>The teenage years are a period of immense change—physically, emotionally, and socially. Yoga offers teenagers a toolkit to manage stress, improve body image, and develop emotional resilience.</p>
      
      <h3>Key Focus Areas</h3>
      <ul>
        <li><strong>Stress Management:</strong> Techniques to handle academic pressure and social anxiety.</li>
        <li><strong>Posture Correction:</strong> Addressing "tech neck" and other issues caused by prolonged device use.</li>
        <li><strong>Hormonal Balance:</strong> Specific sequences to support the body during puberty.</li>
        <li><strong>Self-Discovery:</strong> Encouraging a positive self-image and inner peace.</li>
      </ul>

      <p>Our Teen Wellness program focuses on building core strength, improving flexibility, and introducing meditation techniques that help teens stay grounded and focused in a digital world.</p>
    `,
  },
  "adult-programs": {
    slug: "adult-programs",
    title: "Adult Programs",
    age: "20-50 years",
    image: adultYogaDm,
    heroImage: adultYogaHero,
    description: "Holistic wellness solutions for the modern adult to manage stress, health, and vitality.",
    content: `
      <h2>Peak Performance and Holistic Health</h2>
      <p>For adults, balancing career, family, and personal growth can be a daunting task. Our adult programs are designed to provide a comprehensive approach to health that fits into a busy lifestyle.</p>
      
      <h3>What to Expect</h3>
      <ul>
        <li><strong>Disease Management:</strong> Targeted therapy for conditions like PCOD, Diabetes, and Hypertension.</li>
        <li><strong>Core Strength:</strong> Building a strong foundation for better posture and injury prevention.</li>
        <li><strong>Mental Clarity:</strong> Advanced pranayama and meditation to enhance cognitive function and reduce burnout.</li>
        <li><strong>Weight Management:</strong> Dynamic sequences to boost metabolism and improve body composition.</li>
      </ul>

      <p>Whether you are a beginner or an experienced practitioner, our programs offer a scientific and evidence-based approach to yoga that brings measurable results to your health and well-being.</p>
    `,
  },
  "senior-care": {
    slug: "senior-care",
    title: "Senior Care",
    age: "50+ years",
    image: seniorYogaDm,
    heroImage: seniorYogaHero,
    description: "Graceful aging through gentle movement, joint health, and mindful living.",
    content: `
      <h2>Aging with Grace and Vitality</h2>
      <p>Yoga is a lifelong journey, and its benefits are perhaps most profound in our senior years. Our Senior Care program focuses on maintaining mobility, independence, and a high quality of life.</p>
      
      <h3>Program Highlights</h3>
      <ul>
        <li><strong>Joint Mobility:</strong> Gentle movements to manage arthritis and improve flexibility.</li>
        <li><strong>Balance & Stability:</strong> Exercises to prevent falls and improve coordination.</li>
        <li><strong>Respiratory Health:</strong> Breathing techniques to enhance lung capacity and oxygenation.</li>
        <li><strong>Cognitive Health:</strong> Mindfulness practices to keep the mind sharp and engaged.</li>
      </ul>

      <p>Our instructors are trained to provide modifications for all poses, ensuring that yoga is safe, accessible, and beneficial for seniors of all fitness levels.</p>
    `,
  },
};
