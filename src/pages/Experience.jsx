import {
    Box,
    Heading,
    Text,
    Container,
    VStack,
    HStack,
    Icon,
    Stack,
} from '@chakra-ui/react';
import { motion } from 'framer-motion';

const MotionBox = motion(Box);

const TimelineItem = ({ year, title, company, description, isLast }) => {
    return (
        <HStack align="start" spacing={4} position="relative">
            {/* Timeline dot and line */}
            <VStack spacing={0}>
                <Box
                    w={4}
                    h={4}
                    bg="purple.500"
                    borderRadius="full"
                    border="4px solid"
                    borderColor="white"
                    zIndex={2}
                />
                {!isLast && (
                    <Box w="2px" h="full" bg="gray.200" minH="100px" />
                )}
            </VStack>

            {/* Content */}
            <MotionBox
                flex={1}
                pb={8}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
            >
                <Text fontSize="sm" color="purple.500" fontWeight="bold">
                    {year}
                </Text>
                <Heading size="md" mt={1}>
                    {title}
                </Heading>
                <Text color="gray.500" fontSize="sm" mt={1}>
                    {company}
                </Text>
                <Text color="gray.600" mt={2}>
                    {description}
                </Text>
            </MotionBox>
        </HStack>
    );
};

const Experience = () => {
    const experiences = [
        {
            year: '2022 - Present',
            title: 'Full Stack Web Developer',
            company: 'Freelance',
            description:
                'Developing responsive web applications using React, Node.js, and MongoDB. Working with clients to build custom solutions and deliver high-quality products.',
        },
        {
            year: '2021 - 2022',
            title: 'Frontend Developer',
            company: 'Tech Startup',
            description:
                'Built user interfaces for web applications using React and modern CSS frameworks. Collaborated with design team to implement pixel-perfect designs.',
        },
        {
            year: '2020 - 2021',
            title: 'Junior Web Developer',
            company: 'Digital Agency',
            description:
                'Started my professional journey as a web developer. Worked on various client projects, learning best practices and modern web development technologies.',
        },
    ];

    return (
        <Box minH="calc(100vh - 200px)" py={16}>
            <Container maxW={'4xl'}>
                <Box textAlign="center" mb={12}>
                    <Heading
                        fontSize={{ base: '3xl', md: '5xl' }}
                        fontWeight="bold"
                        mb={4}
                        bgGradient="linear(to-r, purple.400, pink.400)"
                        bgClip="text"
                    >
                        Experience
                    </Heading>
                    <Text fontSize="xl" color="gray.600" maxW="3xl" mx="auto">
                        My professional journey in web development
                    </Text>
                </Box>

                <Box
                    bg="white"
                    p={8}
                    borderRadius="xl"
                    boxShadow="lg"
                    position="relative"
                >
                    <VStack align="stretch" spacing={0}>
                        {experiences.map((exp, index) => (
                            <TimelineItem key={index} {...exp} isLast={index === experiences.length - 1} />
                        ))}
                    </VStack>
                </Box>

                {/* Skills Summary */}
                <MotionBox
                    mt={12}
                    p={8}
                    bg="purple.50"
                    borderRadius="xl"
                    boxShadow="md"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                >
                    <Heading size="md" mb={4}>
                        Professional Highlights
                    </Heading>
                    <Stack spacing={3}>
                        <HStack>
                            <Icon viewBox="0 0 20 20" color="purple.500" boxSize={5}>
                                <path
                                    fill="currentColor"
                                    d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                />
                            </Icon>
                            <Text>2+ years of professional web development experience</Text>
                        </HStack>
                        <HStack>
                            <Icon viewBox="0 0 20 20" color="purple.500" boxSize={5}>
                                <path
                                    fill="currentColor"
                                    d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                />
                            </Icon>
                            <Text>Proficient in full-stack development (MERN stack)</Text>
                        </HStack>
                        <HStack>
                            <Icon viewBox="0 0 20 20" color="purple.500" boxSize={5}>
                                <path
                                    fill="currentColor"
                                    d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                />
                            </Icon>
                            <Text>Strong focus on responsive design and user experience</Text>
                        </HStack>
                    </Stack>
                </MotionBox>
            </Container>
        </Box>
    );
};

export default Experience;
