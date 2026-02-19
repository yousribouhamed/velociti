import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  View,
  Text,
  StyleSheet,
  Image,
  Pressable,
  TextInput,
  Dimensions,
} from 'react-native';
import { SvgXml } from 'react-native-svg';
import { Check, Eye, EyeOff } from 'lucide-react-native';

const FRAME_WIDTH = 437;
const FRAME_HEIGHT = 950;
const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const scaleX = SCREEN_WIDTH / FRAME_WIDTH;
const scaleY = SCREEN_HEIGHT / FRAME_HEIGHT;

const appleXml = `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M21.2806 18.424C20.9328 19.2275 20.5211 19.9672 20.0441 20.6472C19.3938 21.5743 18.8615 22.216 18.4512 22.5724C17.8151 23.1573 17.1337 23.4568 16.4039 23.4739C15.8801 23.4739 15.2483 23.3248 14.5129 23.0224C13.7751 22.7214 13.097 22.5724 12.477 22.5724C11.8268 22.5724 11.1294 22.7214 10.3835 23.0224C9.63647 23.3248 9.03465 23.4824 8.57452 23.498C7.87475 23.5278 7.17725 23.2198 6.48102 22.5724C6.03665 22.1848 5.48084 21.5204 4.81499 20.5791C4.10059 19.5739 3.51326 18.4084 3.05313 17.0795C2.56035 15.6442 2.31332 14.2543 2.31332 12.9087C2.31332 11.3673 2.64638 10.0379 3.31351 8.92386C3.8378 8.02901 4.53531 7.32313 5.40829 6.80494C6.28127 6.28675 7.22452 6.02268 8.24033 6.00579C8.79614 6.00579 9.52502 6.17771 10.4308 6.5156C11.334 6.85463 11.914 7.02656 12.1682 7.02656C12.3583 7.02656 13.0026 6.82552 14.0948 6.42474C15.1276 6.05306 15.9993 5.89916 16.7134 5.95979C18.6485 6.11595 20.1023 6.87876 21.0691 8.25304C19.3385 9.30164 18.4824 10.7703 18.4994 12.6544C18.515 14.122 19.0474 15.3432 20.0938 16.3129C20.5679 16.7629 21.0975 17.1107 21.6867 17.3578C21.5589 17.7283 21.424 18.0832 21.2806 18.424V18.424ZM16.8426 0.960139C16.8426 2.1104 16.4224 3.1844 15.5848 4.17848C14.5739 5.36024 13.3513 6.04312 12.0254 5.93537C12.0085 5.79737 11.9987 5.65214 11.9987 5.49952C11.9987 4.39527 12.4794 3.2135 13.3331 2.24725C13.7593 1.75802 14.3014 1.35123 14.9587 1.02672C15.6146 0.707061 16.235 0.530281 16.8185 0.500009C16.8355 0.653781 16.8426 0.807562 16.8426 0.960124V0.960139Z" fill="black"/></svg>`;
const googleV1Xml = `<svg viewBox="0 0 11.526 11.2658" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11.526 2.43836C11.526 1.62263 11.4599 0.802499 11.3188 0H0V4.62098H6.48173C6.21276 6.11133 5.34853 7.42973 4.08305 8.2675V11.2658H7.95004C10.2209 9.17582 11.526 6.08929 11.526 2.43836Z" fill="#4285F4"/></svg>`;
const googleV2Xml = `<svg viewBox="0 0 18.6779 9.70053" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.7235 9.70053C13.96 9.70053 16.6893 8.63788 18.6779 6.8036L14.811 3.80525C13.7351 4.5372 12.3461 4.95168 10.7279 4.95168C7.59728 4.95168 4.94286 2.83961 3.99045 0H0V3.09094C2.03711 7.14312 6.1863 9.70053 10.7235 9.70053V9.70053Z" fill="#34A853"/></svg>`;
const googleV3Xml = `<svg viewBox="0 0 5.26254 10.7764" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5.26254 7.68547C4.75988 6.19511 4.75988 4.5813 5.26254 3.09094V0H1.2765C-0.425501 3.39078 -0.425501 7.38563 1.2765 10.7764L5.26254 7.68547V7.68547Z" fill="#FBBC04"/></svg>`;
const googleV4Xml = `<svg viewBox="0 0 18.7529 9.70575" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.7235 4.74966C12.4343 4.7232 14.0878 5.36697 15.3268 6.54867L18.7529 3.12262C16.5835 1.0855 13.7042 -0.034466 10.7235 0.000808666C6.18629 0.000808666 2.03711 2.55822 0 6.61481L3.98604 9.70575C4.93404 6.86173 7.59287 4.74966 10.7235 4.74966V4.74966Z" fill="#EA4335"/></svg>`;
const chevronLeftXml = `<svg viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7.5 3L4.5 6L7.5 9" stroke="#516778" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

type OnboardingScreenProps = {
  onAuthComplete?: () => void;
};

export default function OnboardingScreen({ onAuthComplete }: OnboardingScreenProps) {
  const [activeSheet, setActiveSheet] = useState<'signin' | 'signup' | null>(null);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [signUpStep, setSignUpStep] = useState<1 | 2 | 3>(1);
  const [signUpEmail, setSignUpEmail] = useState('');
  const [isSignUpPasswordVisible, setIsSignUpPasswordVisible] = useState(false);
  const [isSignUpConfirmPasswordVisible, setIsSignUpConfirmPasswordVisible] = useState(false);
  const [isTermsAccepted, setIsTermsAccepted] = useState(false);
  const [otpValues, setOtpValues] = useState(['', '', '', '', '', '']);
  const [verificationCountdown, setVerificationCountdown] = useState(29);
  const sheetProgress = useRef(new Animated.Value(0)).current;
  const signUpContentProgress = useRef(new Animated.Value(1)).current;
  const otpInputRefs = useRef<Array<TextInput | null>>([]);
  const hasSubmittedOtpRef = useRef(false);

  const openSignInSheet = () => {
    setActiveSheet('signin');
    Animated.timing(sheetProgress, {
      toValue: 1,
      duration: 320,
      useNativeDriver: true,
    }).start();
  };

  const openSignUpSheet = () => {
    setSignUpStep(1);
    setOtpValues(['', '', '', '', '', '']);
    setVerificationCountdown(29);
    hasSubmittedOtpRef.current = false;
    setActiveSheet('signup');
    Animated.timing(sheetProgress, {
      toValue: 1,
      duration: 320,
      useNativeDriver: true,
    }).start();
  };

  const closeSheet = () => {
    Animated.timing(sheetProgress, {
      toValue: 0,
      duration: 260,
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (finished) {
        setActiveSheet(null);
      }
    });
  };

  const transitionSignUpStep = (nextStep: 1 | 2 | 3) => {
    Animated.timing(signUpContentProgress, {
      toValue: 0,
      duration: 140,
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (!finished) return;
      setSignUpStep(nextStep);
      Animated.timing(signUpContentProgress, {
        toValue: 1,
        duration: 180,
        useNativeDriver: true,
      }).start();
    });
  };

  const handleSheetBack = () => {
    if (activeSheet === 'signup' && signUpStep > 1) {
      transitionSignUpStep((signUpStep - 1) as 1 | 2 | 3);
      return;
    }
    closeSheet();
  };

  const handleOtpChange = (value: string, index: number) => {
    const digit = value.replace(/[^0-9]/g, '').slice(-1);
    setOtpValues((prev) => {
      const next = [...prev];
      next[index] = digit;
      return next;
    });

    if (digit && index < 5) {
      otpInputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyPress = (key: string, index: number) => {
    if (key !== 'Backspace') return;
    if (otpValues[index] !== '') return;
    if (index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    }
  };

  const backdropOpacity = sheetProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });

  const sheetTranslateY = sheetProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [SCREEN_HEIGHT, 0],
  });
  const signUpContentTranslateY = signUpContentProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [8 * scaleY, 0],
  });

  useEffect(() => {
    if (activeSheet !== 'signup' || signUpStep !== 3) return;
    const timer = setTimeout(() => {
      otpInputRefs.current[0]?.focus();
    }, 220);
    return () => clearTimeout(timer);
  }, [activeSheet, signUpStep]);

  useEffect(() => {
    if (activeSheet !== 'signup' || signUpStep !== 3) return;
    if (verificationCountdown <= 0) return;

    const interval = setInterval(() => {
      setVerificationCountdown((prev) => Math.max(prev - 1, 0));
    }, 1000);

    return () => clearInterval(interval);
  }, [activeSheet, signUpStep, verificationCountdown]);

  useEffect(() => {
    if (activeSheet !== 'signup' || signUpStep !== 3) {
      hasSubmittedOtpRef.current = false;
      return;
    }
    const isOtpComplete = otpValues.every((digit) => digit.length === 1);
    if (!isOtpComplete || hasSubmittedOtpRef.current) return;

    hasSubmittedOtpRef.current = true;
    const timer = setTimeout(() => {
      onAuthComplete?.();
    }, 280);

    return () => clearTimeout(timer);
  }, [activeSheet, signUpStep, otpValues, onAuthComplete]);

  const renderSignUpAppleAuthButton = () => (
    <Pressable style={styles.signUpAppleAuthButton}>
      <Image
        source={require('../assets/images/figma/apple-auth-logo.png')}
        style={styles.signUpAppleAuthIcon}
        resizeMode="contain"
      />
      <Text style={styles.signUpAppleAuthText}>Continue with Apple</Text>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <Image
        source={require('../assets/images/onboarding-auth-bg.png')}
        style={styles.background}
        resizeMode="cover"
      />

      <Image
        source={require('../assets/images/onboarding-auth-logo.png')}
        style={styles.logo}
        resizeMode="cover"
      />

      <View style={styles.copyBlock}>
        <Text style={styles.copyText}>Never miss out on what you love{`\n`}All in one app.</Text>
      </View>

      <View style={styles.bottomStack}>
        <View style={styles.rowButtons}>
          <Pressable
            style={[styles.pillButton, styles.leftPillButton]}
            onPress={openSignInSheet}
          >
            <Text style={[styles.pillButtonText, styles.leftPillButtonText]}>Sign In</Text>
          </Pressable>
          <Pressable
            style={[styles.pillButton, styles.rightOutlinedPillButton]}
            onPress={openSignUpSheet}
          >
            <Text style={[styles.pillButtonText, styles.leftPillButtonText]}>Sign Up</Text>
          </Pressable>
        </View>

        <Pressable style={styles.googleButton}>
          <View style={styles.googleIcon}>
            <View style={styles.googleV1}>
              <SvgXml xml={googleV1Xml} width="100%" height="100%" />
            </View>
            <View style={styles.googleV2}>
              <SvgXml xml={googleV2Xml} width="100%" height="100%" />
            </View>
            <View style={styles.googleV3}>
              <SvgXml xml={googleV3Xml} width="100%" height="100%" />
            </View>
            <View style={styles.googleV4}>
              <SvgXml xml={googleV4Xml} width="100%" height="100%" />
            </View>
          </View>
          <Text style={styles.googleText}>Sign in with Google</Text>
        </Pressable>

        <Pressable style={styles.appleButton}>
          <View style={styles.appleInner}>
            <SvgXml xml={appleXml} width={24} height={24} />
            <Text style={styles.appleText}>Continue with Apple</Text>
          </View>
        </Pressable>

        <Text style={styles.legal}>
          By Signing up, you agree to our <Text style={styles.legalBold}>Terms</Text> and{' '}
          <Text style={styles.legalBold}>Privacy Policy</Text>
        </Text>
      </View>

      {activeSheet && (
        <View style={styles.sheetOverlay}>
          <Pressable style={styles.sheetBackdropTouch} onPress={closeSheet}>
            <Animated.View style={[styles.sheetBackdrop, { opacity: backdropOpacity }]} />
          </Pressable>
          <Animated.View
            style={[
              styles.signInSheet,
              activeSheet === 'signup' && signUpStep === 3 && styles.verificationSheet,
              { transform: [{ translateY: sheetTranslateY }] },
            ]}
          >
            <View
              style={[
                styles.sheetHeaderRow,
                activeSheet === 'signup' && signUpStep === 3 && styles.verificationHeaderRow,
              ]}
            >
              <Pressable style={styles.sheetBackButton} onPress={handleSheetBack}>
                <SvgXml xml={chevronLeftXml} width={12 * scaleX} height={12 * scaleY} />
              </Pressable>
              <Text style={styles.sheetTitle}>
                {activeSheet === 'signin'
                  ? 'Sign In'
                  : signUpStep === 3
                    ? 'Verification Code'
                    : 'Sign Up'}
              </Text>
              {!(activeSheet === 'signup' && signUpStep === 3) && (
                <View style={styles.sheetHeaderSpacer} />
              )}
            </View>

            {activeSheet === 'signin' ? (
              <>
                <View style={styles.sheetInputs}>
                  <View style={styles.sheetInput}>
                    <TextInput
                      placeholder="Username"
                      placeholderTextColor="#B0BFC9"
                      style={styles.sheetInputText}
                    />
                  </View>

                  <View style={styles.sheetInput}>
                    <TextInput
                      placeholder="Password"
                      placeholderTextColor="#B0BFC9"
                      style={styles.sheetInputText}
                      secureTextEntry={!isPasswordVisible}
                    />
                    <Pressable
                      onPress={() => setIsPasswordVisible((prev) => !prev)}
                      hitSlop={8}
                      accessibilityRole="button"
                      accessibilityLabel={isPasswordVisible ? 'Hide password' : 'Show password'}
                    >
                      {isPasswordVisible ? (
                        <EyeOff size={24 * scaleX} color="#8BA0B0" />
                      ) : (
                        <Eye size={24 * scaleX} color="#8BA0B0" />
                      )}
                    </Pressable>
                  </View>

                  <Pressable style={styles.sheetForgotWrap}>
                    <Text style={styles.sheetForgotText}>Forgot Password?</Text>
                  </Pressable>
                </View>

                <Pressable style={styles.sheetCta} onPress={onAuthComplete}>
                  <Text style={styles.sheetCtaText}>Let’s go!</Text>
                </Pressable>

                <View style={styles.sheetOrRow}>
                  <View style={styles.sheetOrLine} />
                  <Text style={styles.sheetOrText}>OR</Text>
                  <View style={styles.sheetOrLine} />
                </View>

                <View style={styles.sheetSocialRow}>
                  <Pressable style={styles.sheetAppleBtn}>
                    <SvgXml xml={appleXml} width={24 * scaleX} height={24 * scaleY} />
                    <Text style={styles.sheetAppleText}>Apple</Text>
                  </Pressable>

                  <Pressable style={styles.sheetGoogleBtn}>
                    <View style={styles.googleIcon}>
                      <View style={styles.googleV1}>
                        <SvgXml xml={googleV1Xml} width="100%" height="100%" />
                      </View>
                      <View style={styles.googleV2}>
                        <SvgXml xml={googleV2Xml} width="100%" height="100%" />
                      </View>
                      <View style={styles.googleV3}>
                        <SvgXml xml={googleV3Xml} width="100%" height="100%" />
                      </View>
                      <View style={styles.googleV4}>
                        <SvgXml xml={googleV4Xml} width="100%" height="100%" />
                      </View>
                    </View>
                    <Text style={styles.sheetGoogleText}>Google</Text>
                  </Pressable>
                </View>

                <Text style={styles.sheetFooterText}>
                  Don’t have any account? <Text style={styles.sheetFooterLink}>Sign Up here</Text>
                </Text>
              </>
            ) : (
              <Animated.View
                style={{
                  opacity: signUpContentProgress,
                  transform: [{ translateY: signUpContentTranslateY }],
                  width: '100%',
                  gap: 16 * scaleY,
                }}
              >
                {signUpStep === 1 && (
                  <>
                    <View style={styles.sheetInputs}>
                      <View style={styles.sheetInput}>
                        <TextInput
                          placeholder="Username"
                          placeholderTextColor="#B0BFC9"
                          style={styles.sheetInputText}
                        />
                      </View>

                      <View style={styles.sheetInput}>
                        <TextInput
                          placeholder="Email Address"
                          placeholderTextColor="#B0BFC9"
                          style={styles.sheetInputText}
                          keyboardType="email-address"
                          autoCapitalize="none"
                          value={signUpEmail}
                          onChangeText={setSignUpEmail}
                        />
                      </View>
                    </View>

                    <Pressable style={styles.sheetCta} onPress={() => transitionSignUpStep(2)}>
                      <Text style={styles.sheetCtaText}>Continue</Text>
                    </Pressable>

                    <View style={styles.sheetOrRow}>
                      <View style={styles.sheetOrLine} />
                      <Text style={styles.sheetOrText}>OR</Text>
                      <View style={styles.sheetOrLine} />
                    </View>

                    {renderSignUpAppleAuthButton()}
                  </>
                )}

                {signUpStep === 2 && (
                  <>
                    <View style={styles.sheetInputs}>
                      <View style={styles.sheetInput}>
                        <TextInput
                          placeholder="Password"
                          placeholderTextColor="#B0BFC9"
                          style={styles.sheetInputText}
                          secureTextEntry={!isSignUpPasswordVisible}
                        />
                        <Pressable
                          onPress={() => setIsSignUpPasswordVisible((prev) => !prev)}
                          hitSlop={8}
                          accessibilityRole="button"
                          accessibilityLabel={
                            isSignUpPasswordVisible ? 'Hide password' : 'Show password'
                          }
                        >
                          {isSignUpPasswordVisible ? (
                            <EyeOff size={24 * scaleX} color="#8BA0B0" />
                          ) : (
                            <Eye size={24 * scaleX} color="#8BA0B0" />
                          )}
                        </Pressable>
                      </View>

                      <View style={styles.sheetInput}>
                        <TextInput
                          placeholder="Confirm Password"
                          placeholderTextColor="#B0BFC9"
                          style={styles.sheetInputText}
                          secureTextEntry={!isSignUpConfirmPasswordVisible}
                        />
                        <Pressable
                          onPress={() => setIsSignUpConfirmPasswordVisible((prev) => !prev)}
                          hitSlop={8}
                          accessibilityRole="button"
                          accessibilityLabel={
                            isSignUpConfirmPasswordVisible
                              ? 'Hide confirm password'
                              : 'Show confirm password'
                          }
                        >
                          {isSignUpConfirmPasswordVisible ? (
                            <EyeOff size={24 * scaleX} color="#8BA0B0" />
                          ) : (
                            <Eye size={24 * scaleX} color="#8BA0B0" />
                          )}
                        </Pressable>
                      </View>
                    </View>

                    <Pressable
                      style={styles.termsAgreeRow}
                      onPress={() => setIsTermsAccepted((prev) => !prev)}
                      accessibilityRole="checkbox"
                      accessibilityState={{ checked: isTermsAccepted }}
                    >
                      <View
                        style={[
                          styles.termsCheckbox,
                          isTermsAccepted && styles.termsCheckboxChecked,
                        ]}
                      >
                        {isTermsAccepted && (
                          <Check size={14 * scaleX} color="#FFFFFF" strokeWidth={3} />
                        )}
                      </View>
                      <Text style={styles.termsAgreeText}>
                        I agree with Velociti’s{' '}
                        <Text style={styles.termsAgreeLink}>Terms of services</Text>
                        {'\n'}and <Text style={styles.termsAgreeLink}>Privacy Policy</Text>
                      </Text>
                    </Pressable>

                    <Pressable style={styles.sheetCta} onPress={() => transitionSignUpStep(3)}>
                      <Text style={styles.sheetCtaText}>Ready to conquer!</Text>
                    </Pressable>

                    <View style={styles.sheetOrRow}>
                      <View style={styles.sheetOrLine} />
                      <Text style={styles.sheetOrText}>OR</Text>
                      <View style={styles.sheetOrLine} />
                    </View>

                    {renderSignUpAppleAuthButton()}
                  </>
                )}

                {signUpStep === 3 && (
                  <>
                      <Text style={styles.verificationSubtext}>
                        Enter the 6 digit code that was sent{'\n'}to{' '}
                      <Text style={styles.verificationEmailText}>{signUpEmail.trim()}</Text>
                    </Text>

                    <View style={styles.otpRow}>
                      {otpValues.map((digit, index) => (
                        <TextInput
                          key={`otp-${index}`}
                          ref={(ref) => {
                            otpInputRefs.current[index] = ref;
                          }}
                          value={digit}
                          onChangeText={(text) => handleOtpChange(text, index)}
                          onKeyPress={({ nativeEvent }) => handleOtpKeyPress(nativeEvent.key, index)}
                          keyboardType="number-pad"
                          maxLength={1}
                          textContentType="oneTimeCode"
                          autoComplete="sms-otp"
                          style={[styles.otpCell, index === 0 && styles.otpCellActive]}
                          selectionColor="#5E02DA"
                        />
                      ))}
                    </View>

                    {verificationCountdown > 0 ? (
                      <Text style={styles.verificationTimerText}>
                        Resend available in 00:
                        {verificationCountdown.toString().padStart(2, '0')}
                      </Text>
                    ) : (
                      <Pressable
                        style={styles.verificationResendButton}
                        onPress={() => setVerificationCountdown(29)}
                      >
                        <Text style={styles.verificationResendText}>Resend code</Text>
                      </Pressable>
                    )}
                  </>
                )}
              </Animated.View>
            )}
          </Animated.View>
        </View>
      )}

      <View style={styles.homeIndicatorWrap}>
        <View style={styles.homeIndicator} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 40 * scaleX,
    overflow: 'hidden',
  },
  background: {
    ...StyleSheet.absoluteFillObject,
  },
  logo: {
    position: 'absolute',
    left: 5 * scaleX,
    top: 207 * scaleY,
    width: 149 * scaleX,
    height: 161 * scaleY,
  },
  copyBlock: {
    position: 'absolute',
    left: 22 * scaleX,
    top: 433 * scaleY,
    width: 340 * scaleX,
  },
  copyText: {
    fontFamily: 'System',
    fontSize: 24 * scaleX,
    lineHeight: 28 * scaleY,
    fontWeight: '400',
    color: '#FFFFFF',
  },
  bottomStack: {
    position: 'absolute',
    left: 28 * scaleX,
    top: 651 * scaleY,
    width: 382 * scaleX,
    height: 227 * scaleY,
  },
  rowButtons: {
    width: 382 * scaleX,
    height: 52 * scaleY,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  pillButton: {
    width: 187 * scaleX,
    height: 52 * scaleY,
    borderRadius: 500,
    backgroundColor: '#320174',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10 * scaleX,
  },
  leftPillButton: {
    backgroundColor: '#5E02DA',
  },
  rightOutlinedPillButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#FFFFFF',
  },
  pillButtonText: {
    color: '#FCFCFC',
    fontFamily: 'System',
    fontSize: 22 * scaleX,
    fontWeight: '500',
  },
  leftPillButtonText: {
    fontSize: 16 * scaleX,
  },
  googleButton: {
    marginTop: 16 * scaleY,
    width: 382 * scaleX,
    height: 54 * scaleY,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D5D7DA',
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    columnGap: 12 * scaleX,
  },
  googleIcon: {
    width: 24 * scaleX,
    height: 24 * scaleY,
    position: 'relative',
    overflow: 'hidden',
  },
  googleV1: {
    position: 'absolute',
    left: '51%',
    top: '40.99%',
    width: '48.03%',
    height: '46.94%',
  },
  googleV2: {
    position: 'absolute',
    left: '6.32%',
    top: '59.58%',
    width: '77.82%',
    height: '40.42%',
  },
  googleV3: {
    position: 'absolute',
    left: '1%',
    top: '27.56%',
    width: '21.93%',
    height: '44.9%',
  },
  googleV4: {
    position: 'absolute',
    left: '6.32%',
    top: 0,
    width: '78.14%',
    height: '40.44%',
  },
  googleText: {
    fontFamily: 'System',
    fontSize: 20 * scaleX,
    fontWeight: '600',
    lineHeight: 24 * scaleY,
    color: '#414651',
  },
  appleButton: {
    marginTop: 16 * scaleY,
    width: 382 * scaleX,
    height: 54 * scaleY,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 * scaleY },
    shadowOpacity: 0.17,
    shadowRadius: 3,
    elevation: 2,
  },
  appleInner: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 15 * scaleX,
  },
  appleText: {
    fontFamily: 'System',
    fontSize: 20 * scaleX,
    fontWeight: '500',
    color: '#000000',
  },
  legal: {
    marginTop: 16 * scaleY,
    width: 358 * scaleX,
    alignSelf: 'center',
    textAlign: 'center',
    color: '#FFFFFF',
    fontFamily: 'System',
    fontSize: 14 * scaleX,
    lineHeight: 19 * scaleY,
  },
  legalBold: {
    fontWeight: '700',
  },
  homeIndicatorWrap: {
    position: 'absolute',
    left: 0,
    top: 913.043 * scaleY,
    width: 437 * scaleX,
    height: 36.9565 * scaleY,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 8 * scaleY,
  },
  homeIndicator: {
    width: 135 * scaleX,
    height: 5 * scaleY,
    borderRadius: 100,
    backgroundColor: '#000000',
  },
  sheetOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    alignItems: 'center',
    zIndex: 10,
  },
  sheetBackdropTouch: {
    ...StyleSheet.absoluteFillObject,
  },
  sheetBackdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.08)',
  },
  signInSheet: {
    width: SCREEN_WIDTH,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: '#FFFFFF',
    padding: 16 * scaleX,
    paddingBottom: 56 * scaleY,
    gap: 16 * scaleY,
  },
  verificationSheet: {
    paddingBottom: 56 * scaleY,
  },
  sheetHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  verificationHeaderRow: {
    justifyContent: 'flex-start',
    columnGap: 80 * scaleX,
  },
  sheetBackButton: {
    width: 34 * scaleX,
    height: 34 * scaleY,
    borderRadius: 9999,
    backgroundColor: '#ECEFF2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sheetTitle: {
    color: '#000000',
    fontFamily: 'Satoshi-Black',
    fontSize: 18 * scaleX,
    lineHeight: 24 * scaleY,
  },
  sheetHeaderSpacer: {
    width: 34 * scaleX,
    height: 34 * scaleY,
  },
  sheetInputs: {
    gap: 8 * scaleY,
  },
  sheetInput: {
    height: 46 * scaleY,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D5DDE2',
    backgroundColor: '#F9FAFB',
    paddingHorizontal: 12 * scaleX,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sheetInputText: {
    flex: 1,
    paddingVertical: 0,
    color: '#516778',
    fontFamily: 'System',
    fontSize: 16 * scaleX,
  },
  sheetForgotWrap: {
    alignSelf: 'flex-end',
    marginTop: 2 * scaleY,
  },
  sheetForgotText: {
    color: '#000000',
    fontFamily: 'System',
    fontSize: 16 * scaleX,
    fontWeight: '500',
  },
  sheetCta: {
    width: '100%',
    height: 52 * scaleY,
    borderRadius: 9999,
    backgroundColor: '#5E02DA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sheetCtaText: {
    color: '#FFFFFF',
    fontFamily: 'Satoshi-Black',
    fontSize: 16 * scaleX,
  },
  sheetOrRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8 * scaleX,
  },
  sheetOrLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#B0BFC9',
  },
  sheetOrText: {
    color: '#B0BFC9',
    fontFamily: 'Satoshi-Black',
    fontSize: 16 * scaleX,
  },
  sheetSocialRow: {
    flexDirection: 'row',
    gap: 8 * scaleX,
  },
  sheetAppleBtn: {
    flex: 1,
    height: 54 * scaleY,
    borderRadius: 10,
    backgroundColor: '#ECEFF2',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 15 * scaleX,
  },
  signUpAppleAuthButton: {
    width: '100%',
    minHeight: 54 * scaleY,
    borderRadius: 10,
    backgroundColor: '#ECEFF2',
    paddingHorizontal: 15 * scaleX,
    paddingVertical: 15 * scaleY,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 15 * scaleX,
  },
  signUpAppleAuthIcon: {
    width: 24 * scaleX,
    height: 24 * scaleY,
  },
  signUpAppleAuthText: {
    color: '#000000',
    fontFamily: 'System',
    fontSize: 18 * scaleX,
    lineHeight: 22 * scaleY,
    fontWeight: '500',
  },
  sheetGoogleBtn: {
    flex: 1,
    height: 54 * scaleY,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D5D7DA',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 12 * scaleX,
    shadowColor: '#0A0D12',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  sheetAppleText: {
    color: '#000000',
    fontFamily: 'System',
    fontSize: 18 * scaleX,
    fontWeight: '500',
  },
  sheetGoogleText: {
    color: '#000000',
    fontFamily: 'Satoshi-Black',
    fontSize: 18 * scaleX,
  },
  sheetFooterText: {
    textAlign: 'center',
    color: '#516778',
    fontFamily: 'System',
    fontSize: 16 * scaleX,
    lineHeight: 20 * scaleY,
  },
  sheetFooterLink: {
    fontFamily: 'Satoshi-Black',
    textDecorationLine: 'underline',
  },
  termsAgreeRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    columnGap: 10 * scaleX,
  },
  termsCheckbox: {
    marginTop: 2 * scaleY,
    width: 20 * scaleX,
    height: 20 * scaleY,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#98A2B3',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  termsCheckboxChecked: {
    backgroundColor: '#5E02DA',
    borderColor: '#5E02DA',
  },
  termsAgreeText: {
    flex: 1,
    color: '#516778',
    fontFamily: 'System',
    fontSize: 14 * scaleX,
    lineHeight: 20 * scaleY,
  },
  termsAgreeLink: {
    color: '#101828',
    fontWeight: '700',
  },
  verificationSubtext: {
    color: '#516778',
    fontFamily: 'System',
    fontSize: 18 * scaleX,
    lineHeight: 28 * scaleY,
    textAlign: 'center',
    fontWeight: '500',
  },
  verificationEmailText: {
    color: '#516778',
    fontWeight: '700',
  },
  otpRow: {
    width: '100%',
    flexDirection: 'row',
    columnGap: 8 * scaleX,
  },
  otpCell: {
    flex: 1,
    height: 56 * scaleY,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#D5DDE2',
    backgroundColor: '#F9FAFB',
    textAlign: 'center',
    color: '#101828',
    fontFamily: 'Satoshi-Black',
    fontSize: 22 * scaleX,
  },
  otpCellActive: {
    borderColor: '#859BAB',
  },
  verificationTimerText: {
    color: '#516778',
    fontFamily: 'System',
    fontSize: 18 * scaleX,
    lineHeight: 24 * scaleY,
    textAlign: 'center',
    fontWeight: '500',
  },
  verificationResendButton: {
    alignSelf: 'center',
    minHeight: 40 * scaleY,
    borderRadius: 9999,
    paddingHorizontal: 18 * scaleX,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ECEFF2',
  },
  verificationResendText: {
    color: '#101828',
    fontFamily: 'System',
    fontSize: 16 * scaleX,
    lineHeight: 20 * scaleY,
    fontWeight: '600',
  },
});
