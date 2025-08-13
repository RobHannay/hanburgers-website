const Logo = ({ className = "", size = 120 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {/* Burger bun top */}
    <ellipse
      cx="60"
      cy="35"
      rx="45"
      ry="20"
      fill="url(#bunGradient)"
      stroke="#D2691E"
      strokeWidth="2"
    />
    
    {/* Sesame seeds */}
    <circle cx="45" cy="30" r="2" fill="#F5DEB3" />
    <circle cx="60" cy="28" r="2" fill="#F5DEB3" />
    <circle cx="75" cy="32" r="2" fill="#F5DEB3" />
    <circle cx="52" cy="38" r="1.5" fill="#F5DEB3" />
    <circle cx="68" cy="40" r="1.5" fill="#F5DEB3" />
    
    {/* Lettuce */}
    <path
      d="M20 50 Q30 45 40 50 Q50 55 60 50 Q70 45 80 50 Q90 55 100 50 L95 58 Q85 63 75 58 Q65 53 55 58 Q45 63 35 58 Q25 53 20 58 Z"
      fill="#228B22"
    />
    
    {/* Tomato */}
    <ellipse
      cx="60"
      cy="65"
      rx="35"
      ry="8"
      fill="#FF6347"
    />
    <ellipse
      cx="60"
      cy="63"
      rx="30"
      ry="6"
      fill="#FF4500"
      opacity="0.8"
    />
    
    {/* Cheese */}
    <path
      d="M25 72 L95 72 L92 80 L28 80 Z"
      fill="#FFD700"
    />
    <path
      d="M25 72 L95 72 L92 76 L28 76 Z"
      fill="#FFA500"
      opacity="0.7"
    />
    
    {/* Beef patty */}
    <ellipse
      cx="60"
      cy="85"
      rx="40"
      ry="10"
      fill="url(#pattyGradient)"
      stroke="#8B4513"
      strokeWidth="1"
    />
    
    {/* Burger bun bottom */}
    <ellipse
      cx="60"
      cy="100"
      rx="45"
      ry="15"
      fill="url(#bunBottomGradient)"
      stroke="#D2691E"
      strokeWidth="2"
    />
    
    {/* Gradients */}
    <defs>
      <linearGradient id="bunGradient" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#DEB887" />
        <stop offset="100%" stopColor="#D2691E" />
      </linearGradient>
      
      <linearGradient id="bunBottomGradient" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#CD853F" />
        <stop offset="100%" stopColor="#A0522D" />
      </linearGradient>
      
      <radialGradient id="pattyGradient" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#8B4513" />
        <stop offset="100%" stopColor="#654321" />
      </radialGradient>
    </defs>
  </svg>
);

export default Logo;