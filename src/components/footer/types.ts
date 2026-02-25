export interface FooterProps {
  copyright: string;
  socialMediaLinks: { name: string; url: string }[];
}

export enum SocialMediaPlatform {
  Twitter,
  Facebook,
  Instagram,
}

export type FooterSocialMediaLink = {
  platform: SocialMediaPlatform;
  url: string;
};
