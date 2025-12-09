import {
    Box,
    Heading,
    Text,
    Container,
    Input,
    Textarea,
    Button,
    VStack,
    SimpleGrid,
    HStack,
    Icon,
    Stack,
} from '@chakra-ui/react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useState } from 'react';

const MotionBox = motion(Box);

const ContactInfo = ({ icon, title, info }) => (
    <HStack spacing={4} p={5} borderRadius="lg" bg="white" boxShadow="sm">
        <Box
            bg="purple.100"
            p={3}
            borderRadius="full"
            display="flex"
            alignItems="center"
            justifyContent="center"
        >
            <Icon as={icon} boxSize={6} color="purple.600" />
        </Box>
        <Box>
            <Text fontWeight="bold" fontSize="sm" color="gray.500" textTransform="uppercase">
                {title}
            </Text>
            <Text color="gray.800" fontWeight="medium">
                {info}
            </Text>
        </Box>
    </HStack>
);

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Simulate form submission
        setSubmitted(true);

        // Reset form after 3 seconds
        setTimeout(() => {
            setFormData({
                name: '',
                email: '',
                message: '',
            });
            setSubmitted(false);
        }, 3000);
    };

    return (
        <Box minH="calc(100vh - 200px)" py={20} bgGradient="linear(to-b, white, purple.50)">
            <Container maxW={'6xl'}>
                <Box textAlign="center" mb={16}>
                    <Heading
                        fontSize={{ base: '4xl', md: '6xl' }}
                        fontWeight={800}
                        mb={6}
                        bgGradient="linear(to-r, purple.600, pink.500)"
                        bgClip="text"
                    >
                        Let's Connect
                    </Heading>
                    <Text
                        fontSize="xl"
                        color="gray.600"
                        maxW="2xl"
                        mx="auto"
                        lineHeight="tall"
                    >
                        Have a project in mind or just want to chat? I'd love to hear from you!
                    </Text>
                </Box>

                <SimpleGrid columns={{ base: 1, md: 2 }} spacing={12} maxW="5xl" mx="auto">
                    {/* Contact Form */}
                    <MotionBox
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <Box
                            bg="white"
                            p={10}
                            borderRadius="3xl"
                            boxShadow="2xl"
                            borderTop="6px solid"
                            borderColor="purple.500"
                        >
                            <Heading size="lg" mb={6} color="gray.800">
                                Send a Message
                            </Heading>
                            <form onSubmit={handleSubmit}>
                                <VStack spacing={6} align="stretch">
                                    {submitted && (
                                        <Box
                                            p={5}
                                            bg="green.50"
                                            borderRadius="xl"
                                            borderLeft="6px solid"
                                            borderColor="green.500"
                                        >
                                            <HStack>
                                                <Text fontSize="2xl">✓</Text>
                                                <Text color="green.700" fontWeight="semibold">
                                                    Message sent successfully! I'll get back to you soon.
                                                </Text>
                                            </HStack>
                                        </Box>
                                    )}

                                    <Stack gap={2}>
                                        <Text fontWeight="semibold" color="gray.700">
                                            Name <Text as="span" color="red.500">*</Text>
                                        </Text>
                                        <Input
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            placeholder="Your Name"
                                            required
                                            size="lg"
                                            borderRadius="xl"
                                            borderWidth="2px"
                                            _focus={{
                                                borderColor: 'purple.500',
                                                boxShadow: '0 0 0 1px rgba(168, 85, 247, 0.3)',
                                            }}
                                        />
                                    </Stack>

                                    <Stack gap={2}>
                                        <Text fontWeight="semibold" color="gray.700">
                                            Email <Text as="span" color="red.500">*</Text>
                                        </Text>
                                        <Input
                                            name="email"
                                            type="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="your.email@example.com"
                                            required
                                            size="lg"
                                            borderRadius="xl"
                                            borderWidth="2px"
                                            _focus={{
                                                borderColor: 'purple.500',
                                                boxShadow: '0 0 0 1px rgba(168, 85, 247, 0.3)',
                                            }}
                                        />
                                    </Stack>

                                    <Stack gap={2}>
                                        <Text fontWeight="semibold" color="gray.700">
                                            Message <Text as="span" color="red.500">*</Text>
                                        </Text>
                                        <Textarea
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            placeholder="Tell me about your project..."
                                            rows={6}
                                            required
                                            size="lg"
                                            borderRadius="xl"
                                            borderWidth="2px"
                                            _focus={{
                                                borderColor: 'purple.500',
                                                boxShadow: '0 0 0 1px rgba(168, 85, 247, 0.3)',
                                            }}
                                        />
                                    </Stack>

                                    <Button
                                        type="submit"
                                        colorScheme="purple"
                                        size="lg"
                                        h="60px"
                                        fontSize="lg"
                                        fontWeight="bold"
                                        borderRadius="xl"
                                        boxShadow="0 10px 30px -15px rgba(168, 85, 247, 0.5)"
                                        _hover={{
                                            transform: 'translateY(-3px)',
                                            boxShadow: '0 15px 40px -15px rgba(168, 85, 247, 0.7)',
                                        }}
                                        transition="all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
                                    >
                                        Send Message →
                                    </Button>
                                </VStack>
                            </form>
                        </Box>
                    </MotionBox>

                    {/* Contact Information */}
                    <MotionBox
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <VStack spacing={8} align="stretch" h="full">
                            <Box
                                bgGradient="linear(to-br, purple.500, pink.500)"
                                p={10}
                                borderRadius="3xl"
                                boxShadow="2xl"
                                color="white"
                            >
                                <Heading size="lg" mb={4}>
                                    Get in Touch
                                </Heading>
                                <Text fontSize="md" opacity={0.9} lineHeight="tall">
                                    I'm always interested in hearing about new projects and opportunities.
                                    Whether you have a question or just want to say hi!
                                </Text>
                            </Box>

                            <VStack spacing={4} align="stretch">
                                <ContactInfo
                                    icon={FaEnvelope}
                                    title="Email"
                                    info="zuhaafarooq99@gmail.com"
                                />
                                <ContactInfo
                                    icon={FaPhone}
                                    title="Phone"
                                    info="+92 316 6147497"
                                />
                                <ContactInfo
                                    icon={FaMapMarkerAlt}
                                    title="Location"
                                    info="Multan, Pakistan"
                                />
                            </VStack>

                            <Box
                                bg="pink.50"
                                p={8}
                                borderRadius="2xl"
                                borderLeft="6px solid"
                                borderColor="pink.400"
                            >
                                <Heading size="md" mb={3} color="pink.700">
                                    💡 Quick Response
                                </Heading>
                                <Text color="gray.700" lineHeight="tall">
                                    I typically respond within 24 hours. Looking forward to connecting with you!
                                </Text>
                            </Box>
                        </VStack>
                    </MotionBox>
                </SimpleGrid>
            </Container>
        </Box>
    );
};

export default Contact;
