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
import projects from '../data/projects.json';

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
