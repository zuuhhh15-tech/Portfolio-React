import {
    Box,
    Heading,
    Text,
    Container,
    Stack,
    SimpleGrid,
    Icon,
    HStack,
    VStack,
    Badge,
} from '@chakra-ui/react';
import { FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaJs, FaGitAlt } from 'react-icons/fa';
import { SiMongodb, SiExpress, SiTailwindcss } from 'react-icons/si';
import { motion } from 'framer-motion';
import skills from '../data/skills.json';
import profile from '../data/profile.json';

const MotionBox = motion(Box);

const SkillCard = ({ icon, name, color }) => (
    <MotionBox
        p={5}
        bg="white"
        rounded="lg"
        textAlign="center"
        boxShadow="md"
        whileHover={{ scale: 1.05, boxShadow: 'xl' }}
        transition={{ duration: 0.2 }}
    >
        <Icon as={icon} w={12} h={12} color={color} mb={2} />
        <Text fontWeight="semibold">{name}</Text>
    </MotionBox>
);

const About = () => {
    const iconMap = {
        FaReact,
        FaNodeJs,
        FaHtml5,
        FaCss3Alt,
        FaJs,
        FaGitAlt,
        SiMongodb,
        SiExpress,
        SiTailwindcss,
    };

    return (
        <Box minH="calc(100vh - 200px)" py={16}>
            <Container maxW={'7xl'}>
                {/* About Me Section */}
                <VStack spacing={12} align="stretch">
                    <Box textAlign="center">
                        <Heading
                            fontSize={{ base: '3xl', md: '5xl' }}
                            fontWeight="bold"
                            mb={4}
                            bgGradient="linear(to-r, purple.400, pink.400)"
                            bgClip="text"
                        >
                            About Me
                        </Heading>
                        <Text fontSize="xl" color="gray.600" maxW="3xl" mx="auto">
                            {profile.headline}
                        </Text>
                    </Box>

                    {/* Technical Skills */}
                    <Box>
                        <Heading size="lg" mb={8} textAlign="center">
                            Technical Skills
                        </Heading>
                        <SimpleGrid columns={{ base: 2, sm: 3, md: 4, lg: 5 }} spacing={6}>
                            {skills.map((skill, index) => {
                                const IconComp = iconMap[skill.icon] || FaReact;
                                return <SkillCard key={index} icon={IconComp} name={skill.name} color={skill.color} />;
                            })}
                        </SimpleGrid>
                    </Box>

                    {/* Education & Experience */}
                    <SimpleGrid columns={{ base: 1, md: 2 }} spacing={10} mt={8}>
                        {/* Education */}
                        <MotionBox
                            bg="purple.50"
                            p={8}
                            borderRadius="xl"
                            boxShadow="lg"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <HStack mb={4}>
                                <Icon viewBox="0 0 20 20" boxSize={6} color="purple.500">
                                    <path
                                        fill="currentColor"
                                        d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"
                                    />
                                </Icon>
                                <Heading size="md">Education</Heading>
                            </HStack>
                            <Stack spacing={2}>
                                <Text fontWeight="bold" fontSize="lg" color="purple.600">
                                    {profile.education.institution}
                                </Text>
                                <Badge colorScheme="purple" fontSize="md" w="fit-content">
                                    GPA: {profile.education.gpa}
                                </Badge>
                                <Text color="gray.600">
                                    {profile.education.degree}
                                </Text>
                                <Text fontSize="sm" color="gray.500">
                                    {profile.education.focus}
                                </Text>
                            </Stack>
                        </MotionBox>

                        {/* Experience */}
                        <MotionBox
                            bg="pink.50"
                            p={8}
                            borderRadius="xl"
                            boxShadow="lg"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <HStack mb={4}>
                                <Icon viewBox="0 0 20 20" boxSize={6} color="pink.500">
                                    <path
                                        fill="currentColor"
                                        d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z"
                                    />
                                    <path
                                        fill="currentColor"
                                        d="M2 13.692V16a2 2 0 002 2h12a2 2 0 002-2v-2.308A24.974 24.974 0 0110 15c-2.796 0-5.487-.46-8-1.308z"
                                    />
                                </Icon>
                                <Heading size="md">Experience</Heading>
                            </HStack>
                            <Stack spacing={2}>
                                <Text fontWeight="bold" fontSize="lg" color="pink.600">
                                    {profile.experienceSummary.title}
                                </Text>
                                <Badge colorScheme="pink" fontSize="md" w="fit-content">
                                    {profile.experienceSummary.years}
                                </Badge>
                                <Text color="gray.600">
                                    {profile.experienceSummary.area}
                                </Text>
                                <Text fontSize="sm" color="gray.500">
                                    {profile.experienceSummary.description}
                                </Text>
                            </Stack>
                        </MotionBox>
                    </SimpleGrid>
                </VStack>
            </Container>
        </Box>
    );
};

export default About;
