import { formatDistanceToNow } from "date-fns";

class GeneralHelpers {
  static getBaseUrl() {
    return "https://web-production-d96b.up.railway.app";
  }

  static getImageUrl(image) {
    return `${this.getBaseUrl()}${image}`;
  }

  static getAvatarPlaceholderUrl() {
    return `https://avatar.iran.liara.run/public/boy?username=Ash`;
  }

  static getPostPlaceHolderUrl(){
    return "https://eldermoraes.com/wp-content/uploads/2023/05/placeholder.png"
  }

  static getTimeAgo(date) {
    return formatDistanceToNow(new Date(date), { addSuffix: true });
  }
}

export default GeneralHelpers;