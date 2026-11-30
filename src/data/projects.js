// Replace the placeholders with your projects. Image paths are relative to public/.
export const projects = [
  {
    id: 'superjump',
    placeholder: false,
    category: 'Face and Hand Tracking 2D Platform Game',
    title: 'SuperJump',
    description: 'A webcam-based 2D platform game that combines real-time face and hand tracking with classic platform gameplay.',
    technologies: ['Python', 'OpenCV', 'MediaPipe', 'NumPy'],
    image: 'images/superjump.png',
    imageAlt: 'SuperJump face and hand-tracking platform game',
    liveUrl: '',
    repositoryUrl: 'https://github.com/jxjuciy/final-project-2d-game.git',
    details: [
      {
        heading: 'The Problem',
        content: 'Traditional platform games rely mainly on keyboard or controller inputs, limiting physical interaction. SuperJump addresses this limitation by introducing webcam-based interaction through facial and hand tracking.',
      },
      {
        heading: 'Architecture and Tech Stack',
        content: 'SuperJump uses Python for game logic, OpenCV for webcam processing, MediaPipe for real-time face and hand tracking, and NumPy for numerical computations and image data processing. These technologies work together to combine computer vision with 2D gameplay.',
      },
      {
        heading: 'My Contributions',
        content: 'I developed the 2D game environment, implemented the player and enemy elements, integrated coins, scoring, lives, and a countdown timer, and incorporated webcam-based face and hand tracking with calibration and visual status indicators.',
      },
      {
        heading: 'Results and Testing',
        content: 'The completed prototype successfully displays the 2D platform game, player statistics, enemies, coins, and obstacles while integrating webcam monitoring, facial detection, head tilt monitoring, and hand tracking indicators.',
      },
    ],
  },
  {
    id: 'rsa-ministock',
    placeholder: false,
    category: 'Inventory Management Dashboard',
    title: 'RSA MiniStock',
    description: 'A centralized inventory system for managing product records, images, prices, and stock, with a dashboard for inventory value and low-stock items.',
    technologies: ['Python', 'HTML5', 'CSS3', 'JavaScript', 'MySQL'],
    image: 'images/rsa-ministock.png',
    imageAlt: 'RSA MiniStock inventory dashboard',
    liveUrl: '',
    repositoryUrl: 'https://github.com/jxjuciy/RSA-MiniStock.git',
    details: [
      {
        heading: 'The Problem',
        content: 'Managing product records, prices, images, and stock quantities manually can make inventory monitoring difficult. RSA MiniStock addresses this problem by providing a centralized system for managing products and monitoring inventory information.',
      },
      {
        heading: 'Architecture and Tech Stack',
        content: 'RSA MiniStock uses Python for backend processing, HTML5 for page structure, CSS3 for interface styling, JavaScript for interactive features, and MySQL for storing product records, prices, images, and stock quantities.',
      },
      {
        heading: 'My Contributions',
        content: 'I developed the inventory management system by implementing product registration, product image management, price and quantity records, and a dashboard that displays total products, stock quantities, inventory value, and low-stock items.',
      },
      {
        heading: 'Results and Testing',
        content: 'The completed system successfully manages product records, displays inventory information through a dashboard, calculates total inventory value, monitors stock quantities, and identifies low-stock items for easier inventory management.',
      },
    ],
  },
]
