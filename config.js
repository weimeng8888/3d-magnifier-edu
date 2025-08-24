// 3D放大镜模拟平台配置文件
// Configuration file for 3D Magnifier Simulation Platform

const APP_CONFIG = {
    // 应用基础设置
    app: {
        title: "3D放大镜模拟教学平台",
        version: "1.0.0",
        description: "交互式3D放大镜教学工具，适配希沃白板",
        author: "科学教育团队"
    },

    // 3D场景配置
    scene: {
        // 背景颜色
        backgroundColor: 0x87CEEB,
        
        // 相机设置
        camera: {
            fov: 75,
            near: 0.1,
            far: 1000,
            defaultPosition: { x: 5, y: 3, z: 5 }
        },

        // 控制器设置
        controls: {
            enableDamping: true,
            dampingFactor: 0.05,
            enableZoom: true,
            enablePan: true,
            maxDistance: 20,
            minDistance: 2,
            enableRotate: true,
            rotateSpeed: 1.0,
            zoomSpeed: 1.2,
            panSpeed: 0.8
        },

        // 光照配置
        lighting: {
            ambient: {
                color: 0xffffff,
                intensity: 0.6
            },
            directional: {
                color: 0xffffff,
                intensity: 0.8,
                position: { x: 10, y: 10, z: 5 },
                castShadow: true,
                shadowMapSize: 2048
            },
            point: {
                color: 0xfff8dc,
                intensity: 0.5,
                distance: 50,
                position: { x: -5, y: 5, z: -5 }
            }
        }
    },

    // 放大镜模型配置
    magnifier: {
        // 镜片设置
        lens: {
            radius: 1.4,
            thickness: 0.3, // Z轴压缩比例
            segments: 32,
            shape: 'convex', // 凸透镜形状
            material: {
                color: 0xa6d8f0,
                transparent: true,
                opacity: 0.6,
                roughness: 0.02,
                metalness: 0.0,
                clearcoat: 1.0,
                clearcoatRoughness: 0.02,
                transmission: 0.95,
                thickness: 0.3,
                ior: 1.52 // 玻璃折射率
            },
            features: {
                centerMark: {
                    enabled: true,
                    color: 0x0000ff,
                    opacity: 0.5,
                    radius: 0.03
                },
                outline: {
                    enabled: true,
                    color: 0x4169E1,
                    opacity: 0.8,
                    thickness: 0.02
                },
                edgeLines: {
                    enabled: true,
                    count: 8,
                    color: 0x6495ED,
                    opacity: 0.6,
                    thickness: 0.01,
                    length: 0.25
                }
            }
        },

        // 镜框设置
        frame: {
            radius: 1.55,
            tubeRadius: 0.08,
            radialSegments: 12,
            tubularSegments: 60,
            material: {
                color: 0xFFD700,
                shininess: 50
            },
            innerFrame: {
                enabled: true,
                radius: 1.45,
                tubeRadius: 0.03,
                color: 0xC0C0C0,
                shininess: 80
            },
            connector: {
                enabled: true,
                topRadius: 0.12,
                bottomRadius: 0.15,
                height: 0.3,
                position: { x: 0, y: -1.75, z: 0 }
            }
        },

        // 手柄设置
        handle: {
            radius: { top: 0.12, bottom: 0.15 },
            height: 2.5,
            segments: 16,
            position: { x: 0, y: -3.2, z: 0 },
            connection: {
                enabled: true,
                height: 0.4,
                position: { x: 0, y: -2.0, z: 0 }
            },
            material: {
                color: 0x8B4513,
                shininess: 20
            },
            decorativeRings: {
                count: 3,
                color: 0xFFD700,
                radius: 0.16,
                tubeRadius: 0.02,
                spacing: 0.4,
                startPosition: -2.5
            },
            grip: {
                enabled: true,
                radius: 0.18,
                position: { x: 0, y: -4.3, z: 0 },
                color: 0x654321,
                scale: { x: 1, y: 0.7, z: 1 }
            }
        }
    },

    // 动画配置
    animations: {
        // 拆解动画
        explode: {
            duration: 1000,
            easing: "Back.Out",
            positions: {
                lens: { x: 0, y: 2, z: 0 },
                frame: { x: -2, y: 0, z: 0 },
                handle: { x: 2, y: -1, z: 0 }
            }
        },

        // 视角切换动画
        viewTransition: {
            duration: 1500,
            easing: "Cubic.Out",
            views: {
                front: { x: 0, y: 0, z: 8 },
                side: { x: 8, y: 0, z: 0 },
                top: { x: 0, y: 8, z: 0 },
                default: { x: 5, y: 3, z: 5 }
            }
        },

        // 自动演示时序
        autoDemo: {
            steps: [
                { action: "explode", delay: 500 },
                { action: "showRays", delay: 2000 },
                { action: "sideView", delay: 3500 },
                { action: "frontView", delay: 5000 },
                { action: "reset", delay: 6500 }
            ]
        }
    },

    // 光线演示配置
    rays: {
        incident: {
            color: 0x00ff00,  // 绿色入射光线
            linewidth: 3,
            opacity: 0.8,
            startDistance: 8   // 光线起始距离
        },
        refracted: {
            color: 0xff0000,   // 红色折射光线
            linewidth: 3,
            opacity: 0.8,
            extensionLength: 3  // 焦点后延长距离
        },
        axis: {
            color: 0xffffff,   // 白色光轴
            linewidth: 2,
            opacity: 0.5
        },
        count: 16, // -3 到 3，步长 0.4，排除超出镜片范围的
        range: { min: -3, max: 3, step: 0.4 },
        lensRadius: 1.3,
        focalLength: 3,
        focusPoint: {
            color: 0xff0000,
            size: 0.08,
            emissiveIntensity: 0.3,
            label: 'F (焦点)'
        }
    },

    // 粒子效果配置
    particles: {
        // 3D粒子
        scene: {
            count: 50,
            geometry: {
                radius: 0.02,
                widthSegments: 8,
                heightSegments: 8
            },
            material: {
                color: 0xffffff,
                transparent: true,
                opacity: 0.6
            },
            distribution: {
                range: 20 // ±20 units in each direction
            },
            animation: {
                rotationSpeed: 0.01,
                floatAmplitude: 0.001
            }
        },

        // 背景粒子
        background: {
            count: 20,
            className: "particle",
            animation: {
                duration: { min: 6, max: 10 }, // 6-10秒
                delay: { min: 0, max: 6 } // 0-6秒延迟
            }
        }
    },

    // UI界面配置
    ui: {
        // 控制面板
        controlPanel: {
            width: 320,
            backgroundColor: "rgba(255, 255, 255, 0.95)",
            backdropFilter: "blur(10px)"
        },

        // 按钮样式
        buttons: {
            primary: {
                background: "linear-gradient(45deg, #ff6b6b, #ff8e8e)",
                shadowColor: "rgba(255, 107, 107, 0.4)"
            },
            secondary: {
                background: "linear-gradient(45deg, #4ecdc4, #7ed6cc)",
                shadowColor: "rgba(78, 205, 196, 0.4)"
            },
            success: {
                background: "linear-gradient(45deg, #a8e6cf, #88d8c0)",
                shadowColor: "rgba(168, 230, 207, 0.4)"
            }
        },

        // 工具栏
        toolbar: {
            buttonSize: {
                desktop: { width: 60, height: 60, fontSize: 24 },
                mobile: { width: 50, height: 50, fontSize: 20 }
            },
            position: { top: 20, left: 20 },
            gap: 15
        },

        // 滑块控制
        sliders: {
            magnification: {
                min: 1,
                max: 10,
                default: 2,
                step: 0.1
            },
            focal: {
                min: 5,
                max: 30,
                default: 10,
                step: 0.5,
                unit: "cm"
            }
        }
    },

    // 教育内容配置
    education: {
        // 知识点文本
        knowledgePoints: {
            default: "放大镜的核心是凸透镜，其特点是中间厚、边缘薄，能够聚焦光线。当物体位于焦点以内时，我们看到的是正立、放大的虚像。点击不同的按钮来探索放大镜的各个部分和工作原理！",
            
            exploded: "放大镜已拆解！观察凸透镜特征：红色中心球=最厚处，蓝色圆环=边界，绿色线条=边缘厚度，黄色轮廓=凸透镜截面形状。",
            assembled: "放大镜已组装完成。凸透镜、镜框和手柄连接成一个完整的光学工具。",
            
            views: {
                front: "正面视图：可以清楚看到镜片的圆形结构和透明效果。",
                side: "侧面视图：清楚观察凸透镜的弧形轮廓，注意中间厚（红色中心）、边缘薄的特征，以及显示厚度变化的绿色线条。",
                top: "俯视图：从上方观察放大镜的整体结构布局。",
                reset: "视角已重置为默认角度。现在您可以自由旋转和缩放来探索放大镜。"
            },
            
            features: {
                rays: "光线演示：绿色线条是垂直射入镜面的平行光线，红色线条是经凸透镜折射后汇聚到焦点F的光线。白色线是光轴。",
                raysOff: "光线演示已关闭。",
                grid: "参考网格已显示，帮助您更好地理解空间关系。",
                gridOff: "参考网格已隐藏。",
                lens: "聚焦镜片：红色球=中心最厚，蓝色环=边界，绿色线=边缘厚度，黄色线=凸透镜弧形截面，白色面=镜面反射。",
                demo: "开始自动演示放大镜的工作原理...",
                demoComplete: "演示完成！您现在可以手动探索放大镜的各个功能。"
            },
            
            welcome: "欢迎来到3D放大镜学习平台！点击左侧按钮开始探索，用手指或鼠标旋转、缩放视图。"
        }
    },

    // 触屏配置
    touch: {
        // 手势识别阈值
        gestures: {
            tapThreshold: 10, // 像素
            longPressTime: 500, // 毫秒
            swipeThreshold: 30, // 像素
            pinchThreshold: 10 // 像素
        },

        // 希沃白板优化
        seewoOptimization: {
            enableMultiTouch: true,
            preventDefaultScroll: true,
            largeButtonMode: true,
            enhancedTouchFeedback: true
        }
    },

    // 性能配置
    performance: {
        // 渲染优化
        rendering: {
            antialias: true,
            shadowMap: true,
            shadowMapType: "PCFSoftShadowMap",
            pixelRatio: Math.min(window.devicePixelRatio, 2)
        },

        // 模型优化
        models: {
            enableLOD: false, // 暂时关闭LOD，可在需要时开启
            maxVertices: 10000,
            geometryCache: true
        },

        // 动画优化
        animations: {
            maxFPS: 60,
            enableVSync: true,
            pauseOnInactive: true
        }
    },

    // 调试配置
    debug: {
        enabled: false, // 生产环境设为false
        showStats: false,
        showAxes: false,
        showWireframe: false,
        logLevel: "warn", // "debug", "info", "warn", "error"
        
        // 调试工具
        tools: {
            orbitControlsHelper: false,
            cameraHelper: false,
            lightHelper: false,
            gridHelper: false
        }
    },

    // 兼容性配置
    compatibility: {
        // 浏览器检测
        browsers: {
            chrome: { min: 60 },
            firefox: { min: 55 },
            safari: { min: 11 },
            edge: { min: 79 }
        },

        // 功能降级
        fallbacks: {
            webglUnavailable: "您的浏览器不支持WebGL，无法显示3D内容。请使用现代浏览器。",
            lowPerformance: "检测到性能较低，已自动降低画质。",
            touchUnavailable: "检测到非触屏设备，已切换为鼠标操作模式。"
        }
    }
};

// 导出配置对象
if (typeof module !== 'undefined' && module.exports) {
    module.exports = APP_CONFIG;
} else if (typeof window !== 'undefined') {
    window.APP_CONFIG = APP_CONFIG;
}
