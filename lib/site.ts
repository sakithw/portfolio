export const site = {
  name: "Sakith Wijesinghe",
  role: "Software Developer",
  email: "sakithrw@gmail.com",
  github: "https://github.com/sakithw",
  linkedin: "https://www.linkedin.com/in/sakith-wijesinghe/",
  facebook: "https://www.facebook.com/sakithrw/",
} as const;

export const socialLinks = [
  { label: "GitHub", href: site.github },
  { label: "LinkedIn", href: site.linkedin },
  { label: "Facebook", href: site.facebook },
] as const;
