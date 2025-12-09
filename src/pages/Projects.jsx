import {
    Box,
    Heading,
    Text,
    Container,
    SimpleGrid,
    Image,
    Stack,
    Button,
    Badge,
    HStack,
    Icon,
} from '@chakra-ui/react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';

const MotionBox = motion(Box);

const ProjectCard = ({ title, description, image, techStack, githubLink, demoLink }) => {
    return (
        <MotionBox
            bg="white"
            borderRadius="xl"
            overflow="hidden"
            boxShadow="lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -8, boxShadow: '2xl' }}
            transition={{ duration: 0.3 }}
        >
            <Image src={image} alt={title} h="200px" w="full" objectFit="cover" />
            <Stack p={6} spacing={4}>
                <Heading size="md">{title}</Heading>
                <Text color="gray.600">{description}</Text>

                <HStack spacing={2} flexWrap="wrap">
                    {techStack.map((tech, index) => (
                        <Badge key={index} colorScheme="purple" variant="subtle">
                            {tech}
                        </Badge>
                    ))}
                </HStack>

                <HStack spacing={3}>
                    <Button
                        as="a"
                        href={githubLink}
                        target="_blank"
                        size="sm"
                        leftIcon={<FaGithub />}
                        colorScheme="purple"
                        variant="outline"
                    >
                        Code
                    </Button>
                    {demoLink && (
                        <Button
                            as="a"
                            href={demoLink}
                            target="_blank"
                            size="sm"
                            leftIcon={<FaExternalLinkAlt />}
                            colorScheme="purple"
                        >
                            Live Demo
                        </Button>
                    )}
                </HStack>
            </Stack>
        </MotionBox>
    );
};

const Projects = () => {
    const projects = [
        {
            title: 'E-Commerce Platform',
            description: 'A full-featured e-commerce platform with shopping cart, payment integration, and admin dashboard.',
            image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=500',
            techStack: ['React', 'Node.js', 'MongoDB', 'Express'],
            githubLink: 'https://github.com/zuuhhh15-tech',
            demoLink: 'https://example.com',
        },
        {
            title: 'Task Management App',
            description: 'A modern task management application with drag-and-drop functionality and real-time updates.',
            image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=500',
            techStack: ['React', 'Firebase', 'Tailwind CSS'],
            githubLink: 'https://github.com/zuuhhh15-tech',
            demoLink: 'https://example.com',
        },
        {
            title: 'Weather Dashboard',
            description: 'Interactive weather dashboard displaying real-time weather data and forecasts for multiple cities.',
            image: 'https://images.unsplash.com/photo-1592210454359-9043f067919b?w=500',
            techStack: ['React', 'API Integration', 'Chart.js'],
            githubLink: 'https://github.com/zuuhhh15-tech',
            demoLink: 'https://example.com',
        },
        {
            title: 'Portfolio Website',
            description: 'A responsive portfolio website template with modern design and smooth animations.',
            image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=500',
            techStack: ['React', 'Chakra UI', 'Framer Motion'],
            githubLink: 'https://github.com/zuuhhh15-tech',
            demoLink: null,
        },
        {
            title: 'Blog Platform',
            description: 'A full-stack blogging platform with markdown support, comments, and user authentication.',
            image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=500',
            techStack: ['React', 'Node.js', 'PostgreSQL'],
            githubLink: 'https://github.com/zuuhhh15-tech',
            demoLink: 'https://example.com',
        },
        {
            title: 'Recipe Finder',
            description: 'Search and save your favorite recipes with nutritional information and cooking instructions.',
            image: 'https://images.unsplash.com/photo-1556910110-a5a63dfd393c?w=500',
            techStack: ['React', 'API Integration', 'CSS3'],
            githubLink: 'https://github.com/zuuhhh15-tech',
            demoLink: null,
        },
    ];

    return (
        <Box minH="calc(100vh - 200px)" py={16}>
            <Container maxW={'7xl'}>
                <Box textAlign="center" mb={12}>
                    <Heading
                        fontSize={{ base: '3xl', md: '5xl' }}
                        fontWeight="bold"
                        mb={4}
                        bgGradient="linear(to-r, purple.400, pink.400)"
                        bgClip="text"
                    >
                        My Projects
                    </Heading>
                    <Text fontSize="xl" color="gray.600" maxW="3xl" mx="auto">
                        A showcase of my recent work and side projects
                    </Text>
                </Box>

                <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={8}>
                    {projects.map((project, index) => (
                        <ProjectCard key={index} {...project} />
                    ))}
                </SimpleGrid>
            </Container>
        </Box>
    );
};

export default Projects;
