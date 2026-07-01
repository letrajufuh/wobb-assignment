export type Platform = "instagram" | "youtube" | "tiktok";

export interface UserProfileSummary {
  user_id: string;
  username?: string;
  url: string;
  picture: string;
  fullname: string;
  is_verified: boolean;
  followers: number;
  engagements?: number;
  engagement_rate?: number;
  handle?: string;
  avg_views?: number;
}

export interface SearchAccount {
  account: {
    user_profile: UserProfileSummary;
    audience_source: string;
  };
}

export interface SearchData {
  total: number;
  accounts: SearchAccount[];
}

export interface TopPost {
  post_id: string;
  image: string;
  thumbnail?: string;
  text?: string;
  stat: {
    likes: number;
    comments: number;
  };
}

export interface FullUserProfile extends UserProfileSummary {
  type?: string;
  description?: string;
  is_business?: boolean;
  posts_count?: number;
  avg_likes?: number;
  avg_comments?: number;
  avg_reels_plays?: number;
  gender?: string;
  age_group?: string;
  top_posts?: TopPost[];
}

export interface AudienceGender {
  code: "MALE" | "FEMALE";
  weight: number;
}

export interface AudienceAge {
  code: string;
  weight: number;
}

export interface AudienceCountry {
  name: string;
  code: string;
  weight: number;
}

export interface AudienceFollowers {
  data: {
    audience_credibility?: number;
    audience_genders?: AudienceGender[];
    audience_ages?: AudienceAge[];
    audience_geo?: { countries: AudienceCountry[] };
  };
}

export interface ProfileDetailResponse {
  cached?: boolean;
  data: {
    success: boolean;
    user_profile: FullUserProfile;
    audience_followers?: AudienceFollowers;
  };
}

export interface ListItem {
  user_id: string;
  username: string;
  fullname: string;
  picture: string;
  followers: number;
  platform: Platform;
  is_verified: boolean;
}
